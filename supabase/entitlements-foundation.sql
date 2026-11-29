-- Foundation only: no payment integration and no premium lesson migration.
-- Do not accept payments until the server-side integration is built and tested.
begin;
create table if not exists public.nihonpath_entitlements (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null check (plan in ('monthly', 'quarterly', 'yearly')),
  status text not null check (status in ('active', 'cancelled', 'expired', 'refunded')),
  access_until timestamptz not null,
  updated_at timestamptz not null default now()
);
alter table public.nihonpath_entitlements enable row level security;
revoke all on public.nihonpath_entitlements from public, anon, authenticated;
grant select on public.nihonpath_entitlements to authenticated;
drop policy if exists entitlements_select_own on public.nihonpath_entitlements;
create policy entitlements_select_own on public.nihonpath_entitlements for select to authenticated using ((select auth.uid()) = user_id);
-- Only trusted backend operations may grant or change entitlements.
create table if not exists public.nihonpath_protected_lessons (
  id uuid primary key default gen_random_uuid(),
  level text not null check (level in ('N5','N4','N3','N2','N1')),
  lesson_number integer not null check (lesson_number > 0),
  title text not null check (char_length(title) <= 200),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  unique (level, lesson_number)
);
alter table public.nihonpath_protected_lessons enable row level security;
revoke all on public.nihonpath_protected_lessons from public, anon, authenticated;
grant select on public.nihonpath_protected_lessons to anon, authenticated;
drop policy if exists lessons_free on public.nihonpath_protected_lessons;
create policy lessons_free on public.nihonpath_protected_lessons for select to anon, authenticated using (level = 'N5' and lesson_number between 1 and 3);
drop policy if exists lessons_active_subscription on public.nihonpath_protected_lessons;
create policy lessons_active_subscription on public.nihonpath_protected_lessons for select to authenticated using (exists (
 select 1 from public.nihonpath_entitlements e
 where e.user_id = (select auth.uid()) and e.status = 'active' and e.access_until > now()
));
commit;
