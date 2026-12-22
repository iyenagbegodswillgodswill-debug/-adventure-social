create table if not exists public.movie_saves (
  user_id uuid not null references auth.users(id) on delete cascade,
  movie_id uuid not null references public.movie_catalog(id) on delete cascade,
  saved_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);
create index if not exists movie_saves_user_saved_idx on public.movie_saves(user_id, saved_at desc);
alter table public.movie_saves enable row level security;
revoke all on public.movie_saves from anon, authenticated;
grant select, insert, delete on public.movie_saves to authenticated;
drop policy if exists movie_saves_read_own on public.movie_saves;
create policy movie_saves_read_own on public.movie_saves for select to authenticated using (user_id=(select auth.uid()));
drop policy if exists movie_saves_insert_own on public.movie_saves;
create policy movie_saves_insert_own on public.movie_saves for insert to authenticated with check (
 user_id=(select auth.uid()) and exists (
  select 1 from public.movie_catalog m where m.id=movie_id and m.status='published' and m.access_mode='free'
 )
);
drop policy if exists movie_saves_delete_own on public.movie_saves;
create policy movie_saves_delete_own on public.movie_saves for delete to authenticated using (user_id=(select auth.uid()));
