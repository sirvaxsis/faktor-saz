-- Server-issued numbers, scoped to owner and document type. Existing documents
-- (including historical duplicates) keep their numbers. Never recycle purged numbers.
begin;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.invoice_number_key(value text)
returns text language sql immutable set search_path = '' as $$
  select case when n ~ '^[0-9]+$' then coalesce(nullif(ltrim(n,'0'),''),'0') else n end
  from (select translate(btrim(coalesce(value,'')), '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', '01234567890123456789') as n) s
$$;

create table if not exists private.invoice_number_claims (
  user_id uuid not null references auth.users(id) on delete cascade,
  doc_type text not null check (doc_type in ('invoice','proforma')),
  number_key text not null,
  invoice_id text not null,
  primary key(user_id,doc_type,number_key)
);
create table if not exists private.invoice_number_counters (
  user_id uuid not null references auth.users(id) on delete cascade,
  doc_type text not null check (doc_type in ('invoice','proforma')),
  last_number numeric(40,0) not null check(last_number >= 0),
  primary key(user_id,doc_type)
);
alter table private.invoice_number_claims enable row level security;
alter table private.invoice_number_counters enable row level security;
revoke all on private.invoice_number_claims,private.invoice_number_counters from public,anon,authenticated;

-- Reserve every historical spelling of a number, including trash. A duplicate
-- legacy group reserves a single key; none of its invoices is rewritten.
insert into private.invoice_number_claims(user_id,doc_type,number_key,invoice_id)
select user_id,doc_type,private.invoice_number_key(inv_number),min(id)
from public.invoices where private.invoice_number_key(inv_number)<>''
group by user_id,doc_type,private.invoice_number_key(inv_number)
on conflict do nothing;
insert into private.invoice_number_counters as c(user_id,doc_type,last_number)
select user_id,doc_type,greatest(max(number_key::numeric),case when doc_type='invoice' then 1000 else 0 end)
from private.invoice_number_claims where number_key ~ '^[0-9]{1,40}$'
group by user_id,doc_type
on conflict(user_id,doc_type) do update set last_number=greatest(c.last_number,excluded.last_number);

create or replace function private.issue_invoice_number(owner_id uuid, kind text)
returns text language plpgsql set search_path = '' as $$
declare issued numeric(40,0);
begin
  insert into private.invoice_number_counters as c(user_id,doc_type,last_number)
  values(owner_id,kind,case when kind='invoice' then 1001 else 1 end)
  on conflict(user_id,doc_type) do update set last_number=c.last_number+1
  returning last_number into issued;
  return issued::text;
end
$$;

create or replace function private.enforce_invoice_number()
returns trigger language plpgsql security definer set search_path = '' as $$
declare key text; claimed_by text;
begin
  if tg_op='UPDATE' then
    if new.user_id<>old.user_id or new.id<>old.id then
      raise exception using errcode='P1002',message='invoice_number_locked';
    end if;
    if new.doc_type=old.doc_type then
      if new.inv_number is distinct from old.inv_number then
        raise exception using errcode='P1002',message='invoice_number_locked';
      end if;
      -- Ignore a forged/mismatching JSON number. The dedicated column is canonical.
      new.data:=jsonb_set(new.data,'{invNumber}',to_jsonb(coalesce(new.inv_number,'')),true);
      return new;
    end if;
  elsif exists(select 1 from public.invoices i where i.user_id=new.user_id and i.id=new.id) then
    -- import_invoices ON CONFLICT(id) DO NOTHING must remain idempotent.
    return new;
  end if;

  -- Same short owner lock and ordering as save/import quota enforcement. No network
  -- operations occur while locked. The claims primary key is the final race guard.
  perform 1 from public.profiles p where p.id=new.user_id for update;
  if not found then raise exception 'no_profile'; end if;
  if tg_op='UPDATE' or new.source='app' or private.invoice_number_key(new.inv_number)='' then
    new.inv_number:=private.issue_invoice_number(new.user_id,new.doc_type);
  end if;
  key:=private.invoice_number_key(new.inv_number);
  insert into private.invoice_number_claims(user_id,doc_type,number_key,invoice_id)
  values(new.user_id,new.doc_type,key,new.id) on conflict do nothing;
  select c.invoice_id into claimed_by from private.invoice_number_claims c
    where c.user_id=new.user_id and c.doc_type=new.doc_type and c.number_key=key;
  if claimed_by<>new.id then
    raise exception using errcode='P1001',message='duplicate_invoice_number';
  end if;
  if key ~ '^[0-9]{1,40}$' then
    insert into private.invoice_number_counters as c(user_id,doc_type,last_number)
    values(new.user_id,new.doc_type,key::numeric)
    on conflict(user_id,doc_type) do update set last_number=greatest(c.last_number,excluded.last_number);
  end if;
  new.data:=jsonb_set(new.data,'{invNumber}',to_jsonb(new.inv_number),true);
  return new;
end
$$;

drop trigger if exists a_invoice_numbering on public.invoices;
create trigger a_invoice_numbering before insert or update on public.invoices
for each row execute function private.enforce_invoice_number();

do $$ begin
  if to_regprocedure('private.save_invoice_before_numbering(text,jsonb,uuid,integer,text)') is null then
    alter function public.save_invoice(text,jsonb,uuid,integer,text) set schema private;
    alter function private.save_invoice(text,jsonb,uuid,integer,text) rename to save_invoice_before_numbering;
  end if;
  if to_regprocedure('private.import_invoices_before_numbering(jsonb)') is null then
    alter function public.import_invoices(jsonb) set schema private;
    alter function private.import_invoices(jsonb) rename to import_invoices_before_numbering;
  end if;
end $$;

create or replace function public.save_invoice(p_id text,p_data jsonb,p_request_id uuid,p_base_rev integer default null,p_device_id text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return public._fail('not_authenticated'); end if;
  return private.save_invoice_before_numbering(p_id,p_data,p_request_id,p_base_rev,p_device_id)
    || jsonb_build_object('numberingVersion',1);
exception
  -- The exception subtransaction also rolls back quota, claims, counters and edits.
  when sqlstate 'P1001' then return public._fail('duplicate_invoice_number');
  when sqlstate 'P1002' then return public._fail('invoice_number_locked');
  when numeric_value_out_of_range then return public._fail('invoice_number_limit');
end
$$;
create or replace function public.import_invoices(p_items jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return public._fail('not_authenticated'); end if;
  return private.import_invoices_before_numbering(p_items);
exception
  when sqlstate 'P1001' then return public._fail('duplicate_invoice_number');
  when numeric_value_out_of_range then return public._fail('invoice_number_limit');
end
$$;
create or replace function public.invoice_numbering_status()
returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object('ok',auth.uid() is not null,'version',1)
$$;
revoke all on function private.invoice_number_key(text),private.issue_invoice_number(uuid,text),private.enforce_invoice_number(),private.save_invoice_before_numbering(text,jsonb,uuid,integer,text),private.import_invoices_before_numbering(jsonb) from public,anon,authenticated;
revoke all on function public.save_invoice(text,jsonb,uuid,integer,text),public.import_invoices(jsonb),public.invoice_numbering_status() from public,anon;
grant execute on function public.save_invoice(text,jsonb,uuid,integer,text),public.import_invoices(jsonb),public.invoice_numbering_status() to authenticated;
notify pgrst,'reload schema';
commit;
