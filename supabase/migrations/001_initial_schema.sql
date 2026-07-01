-- =============================================
-- PostPilot AI — Database Schema Migration
-- Run this in your Supabase SQL Editor
-- =============================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ──────────────────────────────────────────────
-- 1. Profiles table (extends auth.users)
-- ──────────────────────────────────────────────
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  display_name text,
  avatar_url text,
  plan text not null default 'starter' check (plan in ('starter', 'pro', 'enterprise')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

-- Policies: users can only access their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ──────────────────────────────────────────────
-- 2. Generated Posts table
-- ──────────────────────────────────────────────
create table public.generated_posts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  platform text not null check (platform in ('instagram', 'linkedin', 'twitter', 'tiktok')),
  tone text not null,
  topic text not null,
  content text not null,
  word_count integer not null default 0,
  is_favorite boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.generated_posts enable row level security;

-- Policies: users can only access their own posts
create policy "Users can view own posts"
  on public.generated_posts for select
  using (auth.uid() = user_id);

create policy "Users can create own posts"
  on public.generated_posts for insert
  with check (auth.uid() = user_id);

create policy "Users can update own posts"
  on public.generated_posts for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own posts"
  on public.generated_posts for delete
  using (auth.uid() = user_id);

-- ──────────────────────────────────────────────
-- 3. Usage History table
-- ──────────────────────────────────────────────
create table public.usage_history (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  action text not null,
  tokens_used integer not null default 0,
  platform text not null default '',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.usage_history enable row level security;

-- Policies: users can only access their own usage
create policy "Users can view own usage"
  on public.usage_history for select
  using (auth.uid() = user_id);

create policy "Users can insert own usage"
  on public.usage_history for insert
  with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────
-- 4. Auto-create profile on signup (trigger)
-- ──────────────────────────────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ──────────────────────────────────────────────
-- 5. Auto-update updated_at on profiles
-- ──────────────────────────────────────────────
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger on_profile_updated
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

-- ──────────────────────────────────────────────
-- 6. Indexes for performance
-- ──────────────────────────────────────────────
create index idx_generated_posts_user_id on public.generated_posts(user_id);
create index idx_generated_posts_platform on public.generated_posts(platform);
create index idx_generated_posts_is_favorite on public.generated_posts(is_favorite);
create index idx_generated_posts_created_at on public.generated_posts(created_at desc);
create index idx_usage_history_user_id on public.usage_history(user_id);
create index idx_usage_history_created_at on public.usage_history(created_at desc);
