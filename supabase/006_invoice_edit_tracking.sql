-- Apply once in the existing project's Supabase SQL Editor (safe to rerun).
-- Uses the existing save_invoice/RLS/quota implementation; does not replace those rules.
begin;

drop trigger if exists invoice_edit_tracking on public.invoices;
alter table public.invoices
  add column if not exists edit_count integer not null default 0 check (edit_count >= 0),
  add column if not exists last_edited_at timestamptz,
  add column if not exists edit_tracking_started_at timestamptz,
  add column if not exists edit_tracking_baseline text,
  add column if not exists payment_change_count integer not null default 0 check (payment_change_count >= 0),
  add column if not exists last_payment_changed_at timestamptz;

-- Past edit counts cannot be inferred from rev: trash/restore also change rev.
update public.invoices
   set edit_tracking_started_at = clock_timestamp(),
       edit_tracking_baseline = case when source = 'import' then 'import' else 'existing' end
 where edit_tracking_started_at is null;
alter table public.invoices
  alter column edit_tracking_started_at set default now(),
  alter column edit_tracking_started_at set not null,
  alter column edit_tracking_baseline set default 'new',
  alter column edit_tracking_baseline set not null;

create table if not exists public.invoice_edit_requests (
  user_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  payload_hash text not null,
  invoice_id text not null,
  result jsonb not null,
  created_at timestamptz not null default now(),
  primary key(user_id, request_id)
);
create index if not exists invoice_edit_requests_created_idx on public.invoice_edit_requests(user_id, created_at);
alter table public.invoice_edit_requests enable row level security;
revoke all on public.invoice_edit_requests from public, anon, authenticated;

create or replace function public._invoice_edit_content(p_data jsonb)
returns jsonb language sql immutable set search_path = public as $$
  select coalesce(p_data, '{}'::jsonb) - array[
    'id','savedAt','updatedAt','_rev','deletedAt','editMeta','paidStatus','paidAt',
    'nextServiceDate','nextServiceTs','serviceReminderEnabled','serviceReminderMonths','brandFree',
    'schemaVersion','taxCalculationVersion'
  ]::text[]
$$;

create or replace function public._invoice_edit_meta(p_row public.invoices)
returns jsonb language sql immutable set search_path = public as $$
  select jsonb_build_object(
    'version', 1, 'source', 'server', 'baseline', p_row.edit_tracking_baseline,
    'count', p_row.edit_count, 'issuedAt', p_row.created_at,
    'trackingStartedAt', p_row.edit_tracking_started_at, 'lastEditedAt', p_row.last_edited_at,
    'paymentChangeCount', p_row.payment_change_count, 'lastPaymentChangedAt', p_row.last_payment_changed_at
  )
$$;

create or replace function public._track_invoice_edits()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  at timestamptz := clock_timestamp();
begin
  if tg_op = 'INSERT' then
    new.edit_count := 0;
    new.last_edited_at := null;
    new.edit_tracking_started_at := at;
    new.edit_tracking_baseline := case when new.source = 'import' then 'import' else 'new' end;
    new.payment_change_count := 0;
    new.last_payment_changed_at := null;
  else
    -- Never trust client-supplied counters, even in a forged JSON editMeta object.
    new.edit_count := old.edit_count;
    new.last_edited_at := old.last_edited_at;
    new.edit_tracking_started_at := old.edit_tracking_started_at;
    new.edit_tracking_baseline := old.edit_tracking_baseline;
    new.payment_change_count := old.payment_change_count;
    new.last_payment_changed_at := old.last_payment_changed_at;
    if public._invoice_edit_content(old.data) is distinct from public._invoice_edit_content(new.data) then
      new.edit_count := old.edit_count + 1;
      new.last_edited_at := at;
    end if;
    if old.paid_status is distinct from new.paid_status then
      new.payment_change_count := old.payment_change_count + 1;
      new.last_payment_changed_at := at;
    end if;
  end if;
  new.data := jsonb_set(new.data, '{editMeta}', public._invoice_edit_meta(new), true);
  return new;
end
$$;

create trigger invoice_edit_tracking before insert or update on public.invoices
for each row execute function public._track_invoice_edits();

-- JSON metadata keeps the existing column grants and client select queries compatible.
update public.invoices i
   set data = jsonb_set(i.data, '{editMeta}', public._invoice_edit_meta(i), true)
 where i.data->'editMeta' is distinct from public._invoice_edit_meta(i);

-- Preserve the deployed quota/auth implementation and return metadata atomically.
do $$
begin
  if to_regprocedure('public._save_invoice_before_edit_tracking(text,jsonb,uuid,integer,text)') is null then
    if to_regprocedure('public.save_invoice(text,jsonb,uuid,integer,text)') is null then
      raise exception 'Existing save_invoice RPC is required; migration rolled back';
    end if;
    alter function public.save_invoice(text,jsonb,uuid,integer,text)
      rename to _save_invoice_before_edit_tracking;
  end if;
end
$$;

create or replace function public.save_invoice(
  p_id text, p_data jsonb, p_request_id uuid,
  p_base_rev integer default null, p_device_id text default null
)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  result jsonb;
  stored public.invoices%rowtype;
  previous_request public.invoice_edit_requests%rowtype;
  uid uuid := auth.uid();
  blocked boolean;
  fingerprint text;
begin
  if uid is null then return public._fail('not_authenticated'); end if;
  -- Serialize retries with the same profile lock used by the underlying quota RPC.
  select p.blocked into blocked from public.profiles p where p.id = uid for update;
  if blocked then return public._fail('blocked'); end if;
  fingerprint := encode(sha256(convert_to(jsonb_build_object('id',p_id,'data',p_data,'rev',p_base_rev,'device',p_device_id)::text,'UTF8')),'hex');
  select * into previous_request from public.invoice_edit_requests r where r.user_id = uid and r.request_id = p_request_id;
  if found then
    if previous_request.payload_hash <> fingerprint then return public._fail('request_reuse'); end if;
    result := previous_request.result;
  else
    result := public._save_invoice_before_edit_tracking(p_id,p_data,p_request_id,p_base_rev,p_device_id);
    if result->>'ok' = 'true' then
      insert into public.invoice_edit_requests(user_id,request_id,payload_hash,invoice_id,result)
      values(uid,p_request_id,fingerprint,result->>'id',result);
      delete from public.invoice_edit_requests where user_id = uid and created_at < now() - interval '2 days';
    end if;
  end if;
  if result->>'ok' = 'true' then
    select * into stored from public.invoices i where i.user_id = uid and i.id = result->>'id';
    if not found then return public._fail('not_found'); end if;
    -- An old request can be replayed after another edit. Return a consistent current
    -- data/revision pair, never old content labeled with a newer revision.
    result := result || jsonb_build_object('request_rev',result->'rev','rev',stored.rev,'updated_at',stored.updated_at,
      'record',stored.data,'editMeta',stored.data->'editMeta','state',public._quota_state(uid));
  end if;
  return result;
end
$$;

create or replace function public.invoice_edit_tracking_status()
returns jsonb language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null
    then jsonb_build_object('ok',false,'error','not_authenticated')
    else jsonb_build_object('ok',true,'version',1,'serverTime',now()) end
$$;

revoke all on function public._invoice_edit_content(jsonb) from public, anon, authenticated;
revoke all on function public._invoice_edit_meta(public.invoices) from public, anon, authenticated;
revoke all on function public._track_invoice_edits() from public, anon, authenticated;
revoke all on function public._save_invoice_before_edit_tracking(text,jsonb,uuid,integer,text) from public, anon, authenticated;
revoke all on function public.save_invoice(text,jsonb,uuid,integer,text) from public, anon;
revoke all on function public.invoice_edit_tracking_status() from public, anon;
grant execute on function public.save_invoice(text,jsonb,uuid,integer,text) to authenticated;
grant execute on function public.invoice_edit_tracking_status() to authenticated;

notify pgrst, 'reload schema';
commit;
