create table if not exists public.movie_catalog (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 2 and 160),
  description text not null default '' check (char_length(description) <= 3000),
  content_type text not null default 'movie' check (content_type in ('movie','series','short_film','documentary','music_video')),
  genre text not null default 'Drama' check (char_length(btrim(genre)) between 2 and 50),
  country text not null check (char_length(btrim(country)) between 2 and 80),
  release_date date,
  poster_url text check (poster_url is null or poster_url ~* '^https://[^[:space:]]+$'),
  trailer_url text check (trailer_url is null or trailer_url ~* '^https://[^[:space:]]+$'),
  source_name text,
  source_url text check (source_url is null or source_url ~* '^https://[^[:space:]]+$'),
  video_path text,
  video_mime text check (video_mime is null or video_mime in ('video/mp4','video/webm','video/quicktime')),
  video_size_bytes bigint check (video_size_bytes is null or video_size_bytes between 1 and 524288000),
  content_source text not null default 'member_upload' check (content_source in ('member_upload','official_catalogue','provider_link')),
  rights_confirmed boolean not null default false,
  rights_statement text not null check (char_length(btrim(rights_statement)) between 12 and 500),
  status text not null default 'pending' check (status in ('pending','published','rejected','removed')),
  access_mode text not null default 'free' check (access_mode in ('free','paid')),
  is_featured boolean not null default false,
  moderation_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint movie_video_or_provider_check check (
    (video_path is not null and video_mime is not null and video_size_bytes is not null) or source_url is not null
  ),
  constraint movie_video_path_owner_check check (video_path is null or video_path like submitted_by::text || '/%')
);
create index if not exists movie_catalog_public_release_idx on public.movie_catalog(status, access_mode, release_date desc, created_at desc);
create index if not exists movie_catalog_submitter_idx on public.movie_catalog(submitted_by, created_at desc);
alter table public.movie_catalog enable row level security;
revoke all on public.movie_catalog from anon, authenticated;
grant select on public.movie_catalog to anon;
grant select, insert, update, delete on public.movie_catalog to authenticated;
drop policy if exists movie_catalog_public_read on public.movie_catalog;
create policy movie_catalog_public_read on public.movie_catalog for select to anon, authenticated using (status='published' and access_mode='free');
drop policy if exists movie_catalog_owner_read on public.movie_catalog;
create policy movie_catalog_owner_read on public.movie_catalog for select to authenticated using (submitted_by=(select auth.uid()) or (select private.is_admin()));
drop policy if exists movie_catalog_member_submit on public.movie_catalog;
create policy movie_catalog_member_submit on public.movie_catalog for insert to authenticated with check (
 submitted_by=(select auth.uid()) and (select private.member_can_interact((select auth.uid())))
 and rights_confirmed=true and status='pending' and access_mode='free' and content_source='member_upload'
 and video_path is not null and video_path like (select auth.uid())::text || '/%'
);
drop policy if exists movie_catalog_owner_update_pending on public.movie_catalog;
create policy movie_catalog_owner_update_pending on public.movie_catalog for update to authenticated
 using (submitted_by=(select auth.uid()) and status='pending')
 with check (submitted_by=(select auth.uid()) and status='pending' and access_mode='free');
drop policy if exists movie_catalog_owner_delete_pending on public.movie_catalog;
create policy movie_catalog_owner_delete_pending on public.movie_catalog for delete to authenticated
 using (submitted_by=(select auth.uid()) and status in ('pending','rejected'));
drop policy if exists movie_catalog_admin_manage on public.movie_catalog;
create policy movie_catalog_admin_manage on public.movie_catalog for all to authenticated
 using ((select private.is_admin())) with check ((select private.is_admin()));
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('adventure-movies','adventure-movies',false,524288000,array['video/mp4','video/webm','video/quicktime','image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists movie_assets_upload_own_folder on storage.objects;
create policy movie_assets_upload_own_folder on storage.objects for insert to authenticated with check (
 bucket_id='adventure-movies' and (storage.foldername(name))[1]=(select auth.uid())::text
 and (select private.member_can_interact((select auth.uid())))
);
drop policy if exists movie_assets_read_published_or_owner on storage.objects;
create policy movie_assets_read_published_or_owner on storage.objects for select to authenticated using (
 bucket_id='adventure-movies' and exists (select 1 from public.movie_catalog m where m.video_path=name
 and ((m.status='published' and m.access_mode='free') or m.submitted_by=(select auth.uid()) or (select private.is_admin())))
);
drop policy if exists movie_assets_admin_or_owner_delete on storage.objects;
create policy movie_assets_admin_or_owner_delete on storage.objects for delete to authenticated using (
 bucket_id='adventure-movies' and ((storage.foldername(name))[1]=(select auth.uid())::text or (select private.is_admin()))
);
