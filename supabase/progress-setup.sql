-- Run in your NihonPath Supabase SQL Editor. Existing accounts remain unchanged.
begin;
create table if not exists public.nihonpath_learning_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 progress jsonb not null default '{}'::jsonb check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) <= 250000),
 version bigint not null default 1 check (version >= 1),
 updated_at timestamptz not null default now()
);
alter table public.nihonpath_learning_progress enable row level security;
revoke all on public.nihonpath_learning_progress from public, anon;
grant select, insert, update on public.nihonpath_learning_progress to authenticated;
drop policy if exists learning_progress_select on public.nihonpath_learning_progress;
create policy learning_progress_select on public.nihonpath_learning_progress for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists learning_progress_insert on public.nihonpath_learning_progress;
create policy learning_progress_insert on public.nihonpath_learning_progress for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists learning_progress_update on public.nihonpath_learning_progress;
create policy learning_progress_update on public.nihonpath_learning_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
