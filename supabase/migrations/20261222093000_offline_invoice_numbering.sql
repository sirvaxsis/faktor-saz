begin;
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
  -- Only newly issued app documents can request a provisional offline number.
  -- All claims, including purged documents, remain reserved under the owner lock.
  if tg_op='INSERT' and new.source='app' and new.data->'offlineNumberRequested'='true'::jsonb
      and private.invoice_number_key(new.inv_number) ~ '^[1-9][0-9]{0,14}$'
      and not exists(select 1 from private.invoice_number_claims c where c.user_id=new.user_id
         and c.doc_type=new.doc_type and c.number_key=private.invoice_number_key(new.inv_number)) then
    new.inv_number:=private.invoice_number_key(new.inv_number);
  elsif tg_op='UPDATE' or new.source='app' or private.invoice_number_key(new.inv_number)='' then
    new.inv_number:=private.issue_invoice_number(new.user_id,new.doc_type);
  end if;
  new.data:=new.data-'offlineNumberRequested';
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

notify pgrst,'reload schema';
commit;
