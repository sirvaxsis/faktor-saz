begin;

-- Pin search paths on the three previously unpinned internal helpers.
alter function public._fail(text,jsonb) set search_path = '';
alter function public._digits(text) set search_path = '';
alter function public._looks_like_new(jsonb,jsonb) set search_path = '';

-- Count accepted requests only. Serialize identical rate buckets, including RPCs
-- which do not acquire a profile lock. A rejected request creates no rate row.
create or replace function public._rate_ok(p_uid uuid,p_action text,p_limit integer,p_window interval)
returns boolean language plpgsql security definer set search_path = '' as $$
declare active_count integer; checked_at timestamptz;
begin
  if p_uid is null or p_limit <= 0 or p_window <= interval '0 seconds' then return false; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_uid::text || ':' || p_action,0));
  checked_at := clock_timestamp();
  select count(*) into active_count from (
    select 1 from public.rate_events where user_id=p_uid and action=p_action
      and created_at > checked_at-p_window limit p_limit
  ) recent;
  if active_count>=p_limit then return false; end if;
  -- The existing composite index serves this bounded per-owner cleanup.
  delete from public.rate_events where user_id=p_uid and action=p_action
    and created_at <= checked_at-greatest(p_window,interval '2 days');
  insert into public.rate_events(user_id,action,created_at) values(p_uid,p_action,checked_at);
  return true;
end $$;

-- Preserve security events while suppressing repeated identical abuse signals.
-- Administrative audit records and existing security history are untouched.
create or replace function public._log_event(p_uid uuid,p_kind text,p_details jsonb default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_uid is not null and p_kind in ('rate_limited','blocked_save_attempt','quota_exceeded','import_limit','device_limit') then
    perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_uid::text || ':security:' || p_kind,1));
    if exists(select 1 from public.security_events where user_id=p_uid and kind=p_kind
      and created_at>clock_timestamp()-interval '1 minute') then return; end if;
  end if;
  insert into public.security_events(user_id,kind,details) values(p_uid,p_kind,p_details);
end $$;

revoke all on function public._fail(text,jsonb),public._digits(text),public._looks_like_new(jsonb,jsonb),public._rate_ok(uuid,text,integer,interval),public._log_event(uuid,text,jsonb) from public,anon,authenticated;

-- Device registration used to permit unlimited distinct IDs in a single burst.
-- Retain the existing device policy and cap new registrations per hour.
do $$ begin
  if to_regprocedure('private.register_device_before_hardening(text,text)') is null then
    alter function public.register_device(text,text) set schema private;
    alter function private.register_device(text,text) rename to register_device_before_hardening;
  end if;
end $$;
create or replace function public.register_device(p_device_id text,p_label text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare owner_id uuid:=auth.uid(); existing public.user_devices%rowtype; blocked boolean;
begin
  if owner_id is null then return public._fail('not_authenticated'); end if;
  if p_device_id is null or char_length(p_device_id) not between 8 and 64 then return public._fail('bad_request'); end if;
  select p.blocked into blocked from public.profiles p where p.id=owner_id for update;
  if not found then return public._fail('no_profile'); end if;
  if blocked then return public._fail('blocked'); end if;
  if not exists(select 1 from auth.users u where u.id=owner_id and u.email_confirmed_at is not null) then return public._fail('email_not_confirmed'); end if;
  select * into existing from public.user_devices d where d.user_id=owner_id and d.device_id=p_device_id;
  if found then
    if existing.last_seen > now()-interval '15 minutes' then
      return jsonb_build_object('ok',true,'new',false);
    end if;
  elsif not public._rate_ok(owner_id,'register_device',10,interval '1 hour') then
    return public._fail('rate_limited');
  end if;
  return private.register_device_before_hardening(p_device_id,p_label);
end $$;
revoke all on function private.register_device_before_hardening(text,text) from public,anon,authenticated;
revoke all on function public.register_device(text,text) from public,anon;
grant execute on function public.register_device(text,text) to authenticated;
notify pgrst,'reload schema';
commit;
