-- SideQuest PK — Supabase / Postgres schema
--
-- This is a plan, not a deployed database. To use it:
--   1. Create a Supabase project.
--   2. Run this file in the SQL editor (or `supabase db push`).
--   3. Create a Storage bucket named `quest-proof-photos` (private).
--   4. Point src/data/*.ts at real queries instead of the mock arrays.

create extension if not exists "uuid-ossp";

-- One row per person. Supabase Auth manages the actual login (email or
-- phone OTP); this table holds the gameplay profile that hangs off it.
create table users (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid not null references auth.users (id) on delete cascade,
  display_name text not null,
  city text,
  total_xp integer not null default 0,
  streak_days integer not null default 0,
  last_quest_completed_at timestamptz,
  created_at timestamptz not null default now()
);

create unique index users_auth_user_id_idx on users (auth_user_id);

-- The quest catalog. `created_by` is nullable so seed/admin-added quests
-- don't need a fake user.
create table quests (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  city text not null,
  area text,
  category text not null check (
    category in ('food', 'adventure', 'culture', 'photography', 'skill', 'community')
  ),
  description text not null,
  difficulty smallint not null check (difficulty between 1 and 5),
  xp integer not null check (xp > 0),
  time_estimate text,
  budget_pkr text,
  created_by uuid references users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index quests_city_idx on quests (city);
create index quests_category_idx on quests (category);

-- One row per attempt at a quest. `status` tracks the same state machine
-- as the UI: accepted -> submitted -> verifying -> verified (or rejected).
create table quest_submissions (
  id uuid primary key default uuid_generate_v4(),
  quest_id uuid not null references quests (id) on delete cascade,
  user_id uuid not null references users (id) on delete cascade,
  status text not null default 'accepted' check (
    status in ('accepted', 'submitted', 'verifying', 'verified', 'rejected')
  ),
  photo_storage_path text,        -- path inside the quest-proof-photos bucket
  note text,                      -- the "write your experience" text
  ai_verdict text,                -- raw model response, kept for debugging/appeals
  xp_awarded integer,
  accepted_at timestamptz not null default now(),
  submitted_at timestamptz,
  verified_at timestamptz
);

create index quest_submissions_user_idx on quest_submissions (user_id);
create index quest_submissions_quest_idx on quest_submissions (quest_id);

-- Leaderboard is a view, not a stored table — it's always derived from
-- verified submissions, so there's nothing to keep in sync.
create view leaderboard as
select
  u.id as user_id,
  u.display_name,
  u.city,
  coalesce(sum(qs.xp_awarded), 0) as total_xp,
  rank() over (order by coalesce(sum(qs.xp_awarded), 0) desc) as rank
from users u
left join quest_submissions qs
  on qs.user_id = u.id and qs.status = 'verified'
group by u.id, u.display_name, u.city
order by total_xp desc;

-- Row Level Security: people can read everything (it's a public leaderboard
-- app) but can only write their own submissions.
alter table quest_submissions enable row level security;

create policy "Users can read all submissions"
  on quest_submissions for select
  using (true);

create policy "Users can insert their own submissions"
  on quest_submissions for insert
  with check (
    user_id in (select id from users where auth_user_id = auth.uid())
  );

create policy "Users can update their own submissions"
  on quest_submissions for update
  using (
    user_id in (select id from users where auth_user_id = auth.uid())
  );
