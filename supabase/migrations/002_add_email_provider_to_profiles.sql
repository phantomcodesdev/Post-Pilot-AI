-- =============================================
-- PostPilot AI — Add email & provider to profiles
-- Run this in your Supabase SQL Editor
-- =============================================

-- Add email column (nullable, since existing rows won't have it yet)
alter table public.profiles add column if not exists email text;

-- Add provider column with a default of 'email' for existing users
alter table public.profiles add column if not exists provider text not null default 'email';

-- Update the trigger function to also store email and provider on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, email, provider, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_app_meta_data ->> 'provider', 'email'),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;
