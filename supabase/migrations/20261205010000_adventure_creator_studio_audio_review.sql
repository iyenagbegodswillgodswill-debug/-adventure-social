-- Adventure Creator Studio: private audio uploads with owner approval before Feed publication.
create table if not exists public.studio_tracks (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references auth.users(id) on delete cascade,
  artist_name text not null check (char_length(btrim(artist_name)) between 2 and 100),
  track_title text not null check (char_length(btrim(track_title)) between 1 and 140),
  genre text not null check (char_length(btrim(genre)) between 2 and 40),
  description text check (description is null or char_length(description) <= 1200),
  storage_path text not null unique,
  mime_type text not null check (mime_type in ('audio/wav','audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/webm','audio/x-m4a')),
  size_bytes bigint not null check (size_bytes between 1 and 52428800),
  rights_confirmed boolean not null default false,
  rights_statement text not null check (char_length(btrim(rights_statement)) between 12 and 500),
  status text not null default 'pending' check (status in ('pending','approved','rejected','removed')),
  moderation_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint studio_tracks_storage_owner_path check (storage_path like submitted_by::text || '/%')
);
create index if not exists studio_tracks_status_created_idx on public.studio_tracks(status,created_at desc);
create index if not exists studio_tracks_submitter_idx on public.studio_tracks(submitted_by,created_at desc);
alter table public.studio_tracks enable row level security;
revoke all on public.studio_tracks from anon, authenticated;
grant select on public.studio_tracks to anon, authenticated;
grant insert, update on public.studio_tracks to authenticated;
drop policy if exists studio_tracks_read_approved_owner_admin on public.studio_tracks;
create policy studio_tracks_read_approved_owner_admin on public.studio_tracks for select to anon, authenticated
using (status='approved' or submitted_by=(select auth.uid()) or private.is_admin());
drop policy if exists studio_tracks_submit_pending on public.studio_tracks;
create policy studio_tracks_submit_pending on public.studio_tracks for insert to authenticated
with check (submitted_by=(select auth.uid()) and status='pending' and rights_confirmed=true
and private.member_can_interact((select auth.uid())) and storage_path like (select auth.uid())::text || '/%');
drop policy if exists studio_tracks_owner_update_pending_admin on public.studio_tracks;
create policy studio_tracks_owner_update_pending_admin on public.studio_tracks for update to authenticated
using ((submitted_by=(select auth.uid()) and status in ('pending','rejected')) or private.is_admin())
with check ((submitted_by=(select auth.uid()) and status in ('pending','rejected') and rights_confirmed=true) or private.is_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('adventure-studio-audio','adventure-studio-audio',false,52428800,
array['audio/wav','audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/webm','audio/x-m4a'])
on conflict(id) do update set public=false,file_size_limit=52428800,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "Studio owners upload their own audio" on storage.objects;
create policy "Studio owners upload their own audio" on storage.objects for insert to authenticated
with check (bucket_id='adventure-studio-audio' and (storage.foldername(name))[1]=(select auth.uid())::text
and (select private.member_can_interact((select auth.uid()))));
drop policy if exists "Studio audio visible after approval or to owner and admin" on storage.objects;
create policy "Studio audio visible after approval or to owner and admin" on storage.objects for select to anon, authenticated
using (bucket_id='adventure-studio-audio' and exists (
select 1 from public.studio_tracks t where t.storage_path=name
and (t.status='approved' or t.submitted_by=(select auth.uid()) or private.is_admin())));
drop policy if exists "Studio owners and admin delete audio" on storage.objects;
create policy "Studio owners and admin delete audio" on storage.objects for delete to authenticated
using (bucket_id='adventure-studio-audio' and ((storage.foldername(name))[1]=(select auth.uid())::text or private.is_admin()));
comment on table public.studio_tracks is 'Original creator-studio audio submissions. Only owner-approved tracks are discoverable in the Adventure Feed.';
