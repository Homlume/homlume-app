-- Homlume v1: accounts and saved lesson progress.
-- Run once in the Supabase SQL editor (or with `supabase db push`).
-- Row level security means each person can only see and change their own rows.

-- 1. Profile: one row per person.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  journey_stage text not null default 'New to Canada'
    check (journey_stage in ('New to Canada', 'Renting now', 'Saving to buy', 'Already own')),
  province text not null default 'Saskatchewan' check (char_length(province) <= 60),
  terms_accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Lesson progress: one row per person per lesson.
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id smallint not null check (lesson_id between 1 and 100),
  done_at timestamptz,
  saved boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;

create policy "Read own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "Update own profile" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "Insert own profile" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);

create policy "Read own progress" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own progress" on public.lesson_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own progress" on public.lesson_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Delete own progress" on public.lesson_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- 3. Create the profile automatically when someone signs up, using the name,
--    journey stage and province sent from the sign-up screen (or the name
--    from Google / Apple).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  stage text := meta ->> 'journey_stage';
begin
  insert into public.profiles (id, full_name, journey_stage, province, terms_accepted_at)
  values (
    new.id,
    left(coalesce(meta ->> 'full_name', meta ->> 'name', ''), 120),
    case when stage in ('New to Canada', 'Renting now', 'Saving to buy', 'Already own')
         then stage else 'New to Canada' end,
    left(coalesce(meta ->> 'province', 'Saskatchewan'), 60),
    case when meta ->> 'terms_accepted' = 'true' then now() else null end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4. Keep updated_at current.
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();
create trigger lesson_progress_touch before update on public.lesson_progress
  for each row execute function public.touch_updated_at();
