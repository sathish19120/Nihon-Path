-- Add optional study details to existing NihonPath profiles. Safe to rerun.
alter table public.nihonpath_user_profiles
  add column if not exists country text not null default '' check (char_length(country) <= 80),
  add column if not exists target_level text not null default '' check (target_level in ('', 'N5', 'N4', 'N3', 'N2', 'N1')),
  add column if not exists learning_goal text not null default '' check (char_length(learning_goal) <= 200);
