-- Run this once in Supabase Dashboard > SQL Editor > New query.
create table if not exists public.study_entries (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  passage text not null,
  study_date date not null,
  notes text not null default '',
  created_at timestamptz not null default now()
);

alter table public.study_entries enable row level security;

drop policy if exists "Users can read their own study entries" on public.study_entries;
create policy "Users can read their own study entries"
on public.study_entries for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can add their own study entries" on public.study_entries;
create policy "Users can add their own study entries"
on public.study_entries for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own study entries" on public.study_entries;
create policy "Users can delete their own study entries"
on public.study_entries for delete
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can update their own study entries" on public.study_entries;
create policy "Users can update their own study entries"
on public.study_entries for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Allow signed-in users to use the table; row-level security still
-- restricts every operation to rows owned by the current user.
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.study_entries to authenticated;


-- Personal Bible journey data: bookmarks, reading progress and meeting notes.
create table if not exists public.user_study_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  bookmarks jsonb not null default '[]'::jsonb,
  read_chapters jsonb not null default '[]'::jsonb,
  meeting_records jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_study_data enable row level security;

drop policy if exists "Users can read their own Bible journey data" on public.user_study_data;
create policy "Users can read their own Bible journey data"
on public.user_study_data for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can create their own Bible journey data" on public.user_study_data;
create policy "Users can create their own Bible journey data"
on public.user_study_data for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own Bible journey data" on public.user_study_data;
create policy "Users can update their own Bible journey data"
on public.user_study_data for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

grant select, insert, update on table public.user_study_data to authenticated;
