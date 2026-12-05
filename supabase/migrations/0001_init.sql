-- LearnAble MVP schema.
-- Run in Supabase: SQL Editor -> New query -> paste this file -> Run.
-- Then run supabase/seed.sql to load the activities.
--
-- Privacy by design (PRD section 12): a child profile stores only a chosen
-- display name, an avatar and a learning level. No full name, date of birth,
-- school, location or diagnosis. Every child row belongs to one adult account,
-- and Row Level Security makes sure an adult can only ever read or change
-- their own children and their progress.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Activities (read-only reference data; the app's content file is the source)
-- ---------------------------------------------------------------------------
create table if not exists public.activities (
  id              text primary key,
  title           text not null,
  category        text not null check (category in ('literacy', 'numeracy', 'memory', 'everyday')),
  learning_level  smallint not null check (learning_level between 1 and 3),
  skill           text not null,
  instructions    text not null,
  content         jsonb not null,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Children (owned by the adult who created them)
-- ---------------------------------------------------------------------------
create table if not exists public.children (
  id                     uuid primary key default gen_random_uuid(),
  parent_id              uuid not null default auth.uid() references auth.users (id) on delete cascade,
  display_name           text not null check (char_length(btrim(display_name)) between 1 and 30),
  avatar                 text not null default 'sunny',
  learning_level         smallint not null default 1 check (learning_level between 1 and 3),
  assigned_activity_ids  text[] not null default '{}',
  consent_given_at       timestamptz not null,
  created_at             timestamptz not null default now()
);
create index if not exists children_parent_idx on public.children (parent_id);

-- ---------------------------------------------------------------------------
-- Progress: one row per child per activity, updated on each finished attempt
-- ---------------------------------------------------------------------------
create table if not exists public.activity_progress (
  id                 uuid primary key default gen_random_uuid(),
  child_id           uuid not null references public.children (id) on delete cascade,
  activity_id        text not null references public.activities (id) on delete cascade,
  attempts           integer not null default 0 check (attempts >= 0),
  correct_answers    integer not null default 0 check (correct_answers >= 0),
  total_questions    integer not null default 0 check (total_questions >= 0),
  times_completed    integer not null default 0 check (times_completed >= 0),
  best_stars         smallint not null default 0 check (best_stars between 0 and 3),
  seconds_spent      integer not null default 0 check (seconds_spent >= 0),
  completed          boolean not null default false,
  last_completed_at  timestamptz,
  updated_at         timestamptz not null default now(),
  unique (child_id, activity_id)
);
create index if not exists progress_child_idx on public.activity_progress (child_id);

-- ---------------------------------------------------------------------------
-- Rewards (badges); each badge is earned once per child
-- ---------------------------------------------------------------------------
create table if not exists public.rewards (
  id           uuid primary key default gen_random_uuid(),
  child_id     uuid not null references public.children (id) on delete cascade,
  reward_type  text not null,
  earned_at    timestamptz not null default now(),
  unique (child_id, reward_type)
);
create index if not exists rewards_child_idx on public.rewards (child_id);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.activities        enable row level security;
alter table public.children          enable row level security;
alter table public.activity_progress enable row level security;
alter table public.rewards           enable row level security;

-- Activities: any signed-in adult can read; nobody can write through the API.
drop policy if exists "activities readable by signed-in users" on public.activities;
create policy "activities readable by signed-in users" on public.activities
  for select to authenticated using (true);

-- Children: full access to your own rows only.
drop policy if exists "own children" on public.children;
create policy "own children" on public.children
  for all to authenticated
  using (parent_id = (select auth.uid()))
  with check (parent_id = (select auth.uid()));

-- Progress and rewards: only for children you own.
drop policy if exists "progress of own children" on public.activity_progress;
create policy "progress of own children" on public.activity_progress
  for all to authenticated
  using (exists (select 1 from public.children c where c.id = child_id and c.parent_id = (select auth.uid())))
  with check (exists (select 1 from public.children c where c.id = child_id and c.parent_id = (select auth.uid())));

drop policy if exists "rewards of own children" on public.rewards;
create policy "rewards of own children" on public.rewards
  for all to authenticated
  using (exists (select 1 from public.children c where c.id = child_id and c.parent_id = (select auth.uid())))
  with check (exists (select 1 from public.children c where c.id = child_id and c.parent_id = (select auth.uid())));

-- Explicit grants (Supabase grants these by default; kept for clarity).
grant select on public.activities to authenticated;
grant select, insert, update, delete on public.children, public.activity_progress, public.rewards to authenticated;
revoke all on public.activities, public.children, public.activity_progress, public.rewards from anon;

-- ---------------------------------------------------------------------------
-- Record a finished activity attempt atomically (adds to totals, keeps best stars).
-- SECURITY INVOKER: runs as the caller, so RLS still applies.
-- ---------------------------------------------------------------------------
create or replace function public.record_attempt(
  p_child_id uuid,
  p_activity_id text,
  p_attempts integer,
  p_correct integer,
  p_total integer,
  p_stars smallint,
  p_seconds integer
) returns public.activity_progress
language plpgsql
security invoker
set search_path = public
as $$
declare
  result public.activity_progress;
begin
  insert into public.activity_progress as ap
    (child_id, activity_id, attempts, correct_answers, total_questions, times_completed, best_stars, seconds_spent, completed, last_completed_at, updated_at)
  values
    (p_child_id, p_activity_id, greatest(p_attempts, 0), greatest(p_correct, 0), greatest(p_total, 0), 1,
     least(greatest(p_stars, 0), 3), least(greatest(p_seconds, 0), 3600), true, now(), now())
  on conflict (child_id, activity_id) do update set
    attempts          = ap.attempts + excluded.attempts,
    correct_answers   = ap.correct_answers + excluded.correct_answers,
    total_questions   = ap.total_questions + excluded.total_questions,
    times_completed   = ap.times_completed + 1,
    best_stars        = greatest(ap.best_stars, excluded.best_stars),
    seconds_spent     = ap.seconds_spent + excluded.seconds_spent,
    completed         = true,
    last_completed_at = now(),
    updated_at        = now()
  returning * into result;
  return result;
end;
$$;
revoke all on function public.record_attempt(uuid, text, integer, integer, integer, smallint, integer) from public, anon;
grant execute on function public.record_attempt(uuid, text, integer, integer, integer, smallint, integer) to authenticated;
