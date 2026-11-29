-- Draft for a dedicated NihonPath Supabase project. Review before applying.
begin;
create schema if not exists nihonpath_private;
revoke all on schema nihonpath_private from public, anon, authenticated;

create table public.nihonpath_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  created_at timestamptz not null default now()
);
create table public.nihonpath_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) <= 250000),
  version bigint not null default 0 check (version >= 0),
  updated_at timestamptz not null default now()
);
-- Privileged roles live outside exposed schemas. Never infer ownership from a username.
create table nihonpath_private.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  granted_at timestamptz not null default now()
);
revoke all on all tables in schema nihonpath_private from public, anon, authenticated;
alter table public.nihonpath_profiles enable row level security;
alter table public.nihonpath_progress enable row level security;
revoke all on public.nihonpath_profiles, public.nihonpath_progress from public, anon;
grant select, insert, update on public.nihonpath_profiles, public.nihonpath_progress to authenticated;
create policy profile_read_own on public.nihonpath_profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy profile_create_own on public.nihonpath_profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy profile_update_own on public.nihonpath_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy progress_read_own on public.nihonpath_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy progress_create_own on public.nihonpath_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy progress_update_own on public.nihonpath_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
