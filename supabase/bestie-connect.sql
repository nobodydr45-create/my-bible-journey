-- Bestie Connect: private two-person shared space
create extension if not exists pgcrypto;

create table if not exists public.bestie_connections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  partner_id uuid references auth.users(id) on delete cascade,
  invite_code text not null unique,
  status text not null default 'pending' check (status in ('pending','connected')),
  created_at timestamptz not null default now(),
  connected_at timestamptz,
  constraint bestie_distinct_people check (partner_id is null or partner_id <> owner_id)
);

create table if not exists public.bestie_shared_updates (
  id uuid primary key default gen_random_uuid(),
  connection_id uuid not null references public.bestie_connections(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  update_type text not null check (update_type in ('encouragement','shared_goal','reading_plan')),
  content text not null check (char_length(content) between 1 and 2000),
  created_at timestamptz not null default now()
);

alter table public.bestie_connections enable row level security;
alter table public.bestie_shared_updates enable row level security;

drop policy if exists "Besties can view their connection" on public.bestie_connections;
create policy "Besties can view their connection" on public.bestie_connections
for select to authenticated using (auth.uid() = owner_id or auth.uid() = partner_id);

drop policy if exists "Besties can view shared updates" on public.bestie_shared_updates;
create policy "Besties can view shared updates" on public.bestie_shared_updates
for select to authenticated using (
  exists (select 1 from public.bestie_connections c
    where c.id = connection_id and c.status = 'connected'
    and (c.owner_id = auth.uid() or c.partner_id = auth.uid()))
);

drop policy if exists "Connected besties can post updates" on public.bestie_shared_updates;
create policy "Connected besties can post updates" on public.bestie_shared_updates
for insert to authenticated with check (
  author_id = auth.uid() and exists (
    select 1 from public.bestie_connections c
    where c.id = connection_id and c.status = 'connected'
    and (c.owner_id = auth.uid() or c.partner_id = auth.uid())
  )
);

grant select on public.bestie_connections to authenticated;
grant select, insert on public.bestie_shared_updates to authenticated;

create or replace function public.create_bestie_invite()
returns text
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
  new_code text;
begin
  if current_user_id is null then raise exception 'Please sign in first.'; end if;
  if exists (select 1 from public.bestie_connections
    where (owner_id = current_user_id or partner_id = current_user_id)
    and status = 'connected') then
    raise exception 'This account is already connected to a bestie.';
  end if;
  select upper(encode(gen_random_bytes(4), 'hex')) into new_code;
  insert into public.bestie_connections(owner_id, invite_code)
  values (current_user_id, new_code);
  return new_code;
end;
$$;

create or replace function public.join_bestie_invite(invite_code_input text)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
  target_connection public.bestie_connections%rowtype;
begin
  if current_user_id is null then raise exception 'Please sign in first.'; end if;
  if exists (select 1 from public.bestie_connections
    where (owner_id = current_user_id or partner_id = current_user_id)
    and status = 'connected') then
    raise exception 'This account is already connected to a bestie.';
  end if;
  select * into target_connection from public.bestie_connections
    where invite_code = upper(trim(invite_code_input))
      and status = 'pending' and partner_id is null
    for update;
  if not found then raise exception 'Invite code is invalid or has already been used.'; end if;
  if target_connection.owner_id = current_user_id then
    raise exception 'You cannot join your own invite code.';
  end if;
  update public.bestie_connections
    set partner_id = current_user_id, status = 'connected', connected_at = now()
    where id = target_connection.id;
  return target_connection.id;
end;
$$;

revoke all on function public.create_bestie_invite() from public;
revoke all on function public.join_bestie_invite(text) from public;
grant execute on function public.create_bestie_invite() to authenticated;
grant execute on function public.join_bestie_invite(text) to authenticated;

-- Private profile cards: users can edit their own profile and view only
-- their own profile plus the profile of their connected bestie.
create table if not exists public.bestie_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Bible Journey Friend'
    check (char_length(display_name) between 1 and 40),
  avatar text not null default '💜'
    check (char_length(avatar) between 1 and 8),
  updated_at timestamptz not null default now()
);

alter table public.bestie_profiles enable row level security;
revoke all on public.bestie_profiles from anon;
grant select, insert, update on public.bestie_profiles to authenticated;

drop policy if exists "Users can view their own and connected bestie profiles" on public.bestie_profiles;
create policy "Users can view their own and connected bestie profiles"
on public.bestie_profiles for select to authenticated
using (
  user_id = (select auth.uid())
  or exists (
    select 1 from public.bestie_connections c
    where c.status = 'connected'
      and (
        (c.owner_id = (select auth.uid()) and c.partner_id = bestie_profiles.user_id)
        or (c.partner_id = (select auth.uid()) and c.owner_id = bestie_profiles.user_id)
      )
  )
);

drop policy if exists "Users can create their own profile" on public.bestie_profiles;
create policy "Users can create their own profile"
on public.bestie_profiles for insert to authenticated
with check (user_id = (select auth.uid()));

drop policy if exists "Users can update their own profile" on public.bestie_profiles;
create policy "Users can update their own profile"
on public.bestie_profiles for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

-- Optional personal profile theme, used by the app's profile theme picker.
alter table public.bestie_profiles
  add column if not exists theme text not null default 'lavender'
  check (theme in ('lavender','ocean','sunrise','forest'));
