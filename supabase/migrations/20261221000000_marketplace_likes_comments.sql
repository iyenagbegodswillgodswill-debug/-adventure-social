create table if not exists public.marketplace_likes (
  listing_id uuid not null references public.marketplace_listings(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (listing_id, user_id)
);
create table if not exists public.marketplace_comments (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.marketplace_listings(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists marketplace_comments_listing_created_idx
  on public.marketplace_comments(listing_id, created_at desc);
alter table public.marketplace_likes enable row level security;
alter table public.marketplace_comments enable row level security;
drop policy if exists marketplace_likes_read_active on public.marketplace_likes;
create policy marketplace_likes_read_active on public.marketplace_likes
for select to authenticated
using (exists (select 1 from public.marketplace_listings l where l.id=listing_id and l.status='active'));
drop policy if exists marketplace_likes_insert_self on public.marketplace_likes;
create policy marketplace_likes_insert_self on public.marketplace_likes
for insert to authenticated
with check (user_id=(select auth.uid())
 and (select private.member_can_interact((select auth.uid())))
 and exists (select 1 from public.marketplace_listings l where l.id=listing_id and l.status='active'));
drop policy if exists marketplace_likes_delete_self on public.marketplace_likes;
create policy marketplace_likes_delete_self on public.marketplace_likes
for delete to authenticated using (user_id=(select auth.uid()));
drop policy if exists marketplace_comments_read_active on public.marketplace_comments;
create policy marketplace_comments_read_active on public.marketplace_comments
for select to authenticated
using (exists (select 1 from public.marketplace_listings l where l.id=listing_id and l.status='active'));
drop policy if exists marketplace_comments_insert_self on public.marketplace_comments;
create policy marketplace_comments_insert_self on public.marketplace_comments
for insert to authenticated
with check (author_id=(select auth.uid())
 and (select private.member_can_interact((select auth.uid())))
 and exists (select 1 from public.marketplace_listings l where l.id=listing_id and l.status='active'));
drop policy if exists marketplace_comments_delete_self on public.marketplace_comments;
create policy marketplace_comments_delete_self on public.marketplace_comments
for delete to authenticated using (author_id=(select auth.uid()));
grant select, insert, delete on public.marketplace_likes to authenticated;
grant select, insert, delete on public.marketplace_comments to authenticated;
