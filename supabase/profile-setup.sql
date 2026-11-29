-- Run in your NihonPath project's SQL Editor. Re-running is safe.
begin;
create table if not exists public.nihonpath_user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  updated_at timestamptz not null default now()
);
alter table public.nihonpath_user_profiles enable row level security;
revoke all on public.nihonpath_user_profiles from public, anon;
grant select, insert, update on public.nihonpath_user_profiles to authenticated;
drop policy if exists nihonpath_profile_select on public.nihonpath_user_profiles;
create policy nihonpath_profile_select on public.nihonpath_user_profiles for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists nihonpath_profile_insert on public.nihonpath_user_profiles;
create policy nihonpath_profile_insert on public.nihonpath_user_profiles for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists nihonpath_profile_update on public.nihonpath_user_profiles;
create policy nihonpath_profile_update on public.nihonpath_user_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('nihonpath-avatars', 'nihonpath-avatars', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg','image/png','image/webp'];
drop policy if exists nihonpath_avatar_select on storage.objects;
create policy nihonpath_avatar_select on storage.objects for select to authenticated using (bucket_id = 'nihonpath-avatars' and name = (select auth.uid())::text || '/avatar');
drop policy if exists nihonpath_avatar_insert on storage.objects;
create policy nihonpath_avatar_insert on storage.objects for insert to authenticated with check (bucket_id = 'nihonpath-avatars' and name = (select auth.uid())::text || '/avatar');
drop policy if exists nihonpath_avatar_update on storage.objects;
create policy nihonpath_avatar_update on storage.objects for update to authenticated using (bucket_id = 'nihonpath-avatars' and name = (select auth.uid())::text || '/avatar') with check (bucket_id = 'nihonpath-avatars' and name = (select auth.uid())::text || '/avatar');
drop policy if exists nihonpath_avatar_delete on storage.objects;
create policy nihonpath_avatar_delete on storage.objects for delete to authenticated using (bucket_id = 'nihonpath-avatars' and name = (select auth.uid())::text || '/avatar');
-- Add optional study details to existing NihonPath profiles. Safe to rerun.
alter table public.nihonpath_user_profiles
  add column if not exists country text not null default '' check (char_length(country) <= 80),
  add column if not exists target_level text not null default '' check (target_level in ('', 'N5', 'N4', 'N3', 'N2', 'N1')),
  add column if not exists learning_goal text not null default '' check (char_length(learning_goal) <= 200);

commit;
