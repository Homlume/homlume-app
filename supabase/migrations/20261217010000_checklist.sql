-- Step 5: the home buying checklist (Tools tab).
-- One row per ticked item. Unticking deletes the row.
-- Deleting the account deletes these rows too (on delete cascade).

create table public.checklist_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 64),
  checked_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

alter table public.checklist_progress enable row level security;

create policy "Read own checklist" on public.checklist_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add to own checklist" on public.checklist_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own checklist" on public.checklist_progress
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Remove from own checklist" on public.checklist_progress
  for delete to authenticated using ((select auth.uid()) = user_id);
