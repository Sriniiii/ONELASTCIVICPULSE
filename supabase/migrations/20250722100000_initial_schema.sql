/*
# [Initial Database Schema for Civic Pulse]
This migration script sets up the foundational tables, types, and security policies for the Civic Pulse application. It includes tables for user profiles, issues, comments, and upvotes, and establishes the relationships between them.

## Query Description: [This script is foundational and designed to be run on a new or empty database. It creates the entire structure needed for the application to function. It does not alter or delete existing data if run correctly on a new project, but it is not designed for existing schemas.]

## Metadata:
- Schema-Category: ["Structural"]
- Impact-Level: ["High"]
- Requires-Backup: [true]
- Reversible: [false]

## Structure Details:
- **Types Created**: user_role, issue_category, issue_status, issue_priority.
- **Tables Created**: profiles, issues, comments, upvotes.
- **Functions Created**: create_public_profile_for_user().
- **Triggers Created**: on_auth_user_created on auth.users.

## Security Implications:
- RLS Status: [Enabled]
- Policy Changes: [Yes]
- Auth Requirements: [Policies are based on auth.uid() and user roles.]

## Performance Impact:
- Indexes: [Added on foreign keys and PostGIS location data.]
- Triggers: [Added for automatic profile creation.]
- Estimated Impact: [Low initial impact, designed for scalability.]
*/

-- 1. Enable PostGIS Extension
create extension if not exists postgis with schema extensions;

-- 2. Create Custom ENUM Types
create type public.user_role as enum ('Citizen', 'Authority', 'NGO');
create type public.issue_category as enum ('Pothole', 'Garbage', 'Streetlight', 'Water Supply', 'Other');
create type public.issue_status as enum ('Reported', 'In Progress', 'Resolved', 'Rejected');
create type public.issue_priority as enum ('Low', 'Medium', 'High');

-- 3. Create Profiles Table
-- Stores public user data, linked to auth.users
create table public.profiles (
  id uuid not null primary key,
  updated_at timestamptz,
  full_name text,
  avatar_url text,
  role public.user_role not null,
  phone text,

  constraint id foreign key(id) references auth.users(id) on delete cascade
);

-- 4. Create Issues Table
-- Core table for all civic issue reports
create table public.issues (
  id uuid not null primary key default gen_random_uuid(),
  created_at timestamptz with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamptz with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  description text,
  category public.issue_category not null,
  status public.issue_status not null default 'Reported',
  priority public.issue_priority not null default 'Medium',
  reporter_id uuid not null,
  image_urls text[],
  location extensions.geography(Point, 4326),
  address text,

  constraint reporter_id foreign key(reporter_id) references public.profiles(id) on delete cascade
);
-- Add index for spatial queries
create index on public.issues using gist (location);

-- 5. Create Comments Table
create table public.comments (
  id uuid not null primary key default gen_random_uuid(),
  created_at timestamptz with time zone default timezone('utc'::text, now()) not null,
  content text not null,
  issue_id uuid not null,
  user_id uuid not null,

  constraint issue_id foreign key(issue_id) references public.issues(id) on delete cascade,
  constraint user_id foreign key(user_id) references public.profiles(id) on delete cascade
);

-- 6. Create Upvotes Table
-- Junction table for user upvotes on issues
create table public.upvotes (
  issue_id uuid not null,
  user_id uuid not null,
  created_at timestamptz with time zone default timezone('utc'::text, now()) not null,

  primary key(issue_id, user_id),
  constraint issue_id foreign key(issue_id) references public.issues(id) on delete cascade,
  constraint user_id foreign key(user_id) references public.profiles(id) on delete cascade
);

-- 7. Function to create a public profile for a new user
create or replace function public.create_public_profile_for_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role, phone, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    (new.raw_user_meta_data->>'role')::public.user_role,
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

-- 8. Trigger to call the function on new user sign-up
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.create_public_profile_for_user();


-- 9. Set up Row Level Security (RLS)

-- Profiles Table RLS
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update their own profile."
  on public.profiles for update
  using ( auth.uid() = id );

-- Issues Table RLS
alter table public.issues enable row level security;

create policy "Issues are viewable by everyone."
  on public.issues for select
  using ( true );

create policy "Authenticated users can create issues."
  on public.issues for insert
  with check ( auth.role() = 'authenticated' );

create policy "Users can update their own issues, or Authorities can update any."
  on public.issues for update
  using (
    (reporter_id = (select id from public.profiles where id = auth.uid())) or
    ((select role from public.profiles where id = auth.uid()) = 'Authority')
  );

create policy "Users can delete their own issues, or Authorities can delete any."
  on public.issues for delete
  using (
    (reporter_id = (select id from public.profiles where id = auth.uid())) or
    ((select role from public.profiles where id = auth.uid()) = 'Authority')
  );

-- Comments Table RLS
alter table public.comments enable row level security;

create policy "Comments are viewable by everyone."
  on public.comments for select
  using ( true );

create policy "Authenticated users can create comments."
  on public.comments for insert
  with check ( auth.role() = 'authenticated' );

create policy "Users can update their own comments."
  on public.comments for update
  using ( user_id = (select id from public.profiles where id = auth.uid()) );

create policy "Users can delete their own comments, or Authorities can delete any."
  on public.comments for delete
  using (
    (user_id = (select id from public.profiles where id = auth.uid())) or
    ((select role from public.profiles where id = auth.uid()) = 'Authority')
  );

-- Upvotes Table RLS
alter table public.upvotes enable row level security;

create policy "Upvotes are viewable by everyone."
  on public.upvotes for select
  using ( true );

create policy "Authenticated users can upvote."
  on public.upvotes for insert
  with check ( auth.role() = 'authenticated' );

create policy "Users can remove their own upvote."
  on public.upvotes for delete
  using ( user_id = (select id from public.profiles where id = auth.uid()) );
