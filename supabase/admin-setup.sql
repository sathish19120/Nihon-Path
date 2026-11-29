-- Test on a dedicated project first. Assign the owner separately in SQL Editor.
begin;
create schema if not exists nihonpath_private;
revoke all on schema nihonpath_private from public, anon, authenticated;
create table if not exists nihonpath_private.admins (
 user_id uuid primary key references auth.users(id) on delete cascade,
 granted_at timestamptz not null default now()
);
revoke all on nihonpath_private.admins from public, anon, authenticated;
create or replace function public.nihonpath_admin_overview()
returns jsonb language plpgsql security definer set search_path = '' as $$
declare total_users bigint; verified_users bigint;
begin
 if (select auth.uid()) is null or not exists (select 1 from nihonpath_private.admins where user_id = (select auth.uid())) then
  raise exception 'Admin access required' using errcode = '42501';
 end if;
 select count(*), count(*) filter (where email_confirmed_at is not null) into total_users, verified_users from auth.users;
 return pg_catalog.jsonb_build_object('total_users', total_users, 'verified_users', verified_users);
end;
$$;
revoke all on function public.nihonpath_admin_overview() from public, anon, authenticated;
grant execute on function public.nihonpath_admin_overview() to authenticated;
commit;
-- To assign Sathish only, first verify his user UUID in Authentication > Users.
-- Then run separately in the SQL editor, replacing the placeholder with the UUID:
-- insert into nihonpath_private.admins (user_id) values ('YOUR_VERIFIED_USER_UUID'::uuid) on conflict do nothing;
