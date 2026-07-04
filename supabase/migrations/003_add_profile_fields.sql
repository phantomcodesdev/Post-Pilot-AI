-- =============================================
-- PostPilot AI — Add extended profile fields
-- Run this in your Supabase SQL Editor
-- =============================================

-- Add new columns to profiles
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists username text unique;
alter table public.profiles add column if not exists last_login_at timestamptz;
alter table public.profiles add column if not exists email_verified boolean not null default false;

-- Create an index on username for faster lookups
create index if not exists idx_profiles_username on public.profiles(username);

-- Update the trigger function to capture the new fields and generate a sensible username
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare
  base_username text;
  final_username text;
  counter integer := 0;
begin
  -- Try to create a base username from the email prefix, falling back to a random string
  base_username := coalesce(
    split_part(new.email, '@', 1),
    'user_' || substr(md5(random()::text), 1, 8)
  );
  
  -- Clean the base username to only allow alphanumeric and underscores
  base_username := regexp_replace(lower(base_username), '[^a-z0-9_]', '', 'g');
  
  final_username := base_username;
  
  -- Ensure username uniqueness
  while exists (select 1 from public.profiles where username = final_username) loop
    counter := counter + 1;
    final_username := base_username || counter::text;
  end loop;

  insert into public.profiles (
    id, 
    display_name, 
    full_name,
    username,
    email, 
    provider, 
    avatar_url,
    email_verified,
    last_login_at
  )
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    final_username,
    new.email,
    coalesce(new.raw_app_meta_data ->> 'provider', 'email'),
    new.raw_user_meta_data ->> 'avatar_url',
    coalesce((new.email_confirmed_at is not null), false),
    now()
  );
  
  return new;
end;
$$;
