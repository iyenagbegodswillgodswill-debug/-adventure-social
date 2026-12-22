drop policy if exists movie_assets_public_read_published on storage.objects;
create policy movie_assets_public_read_published on storage.objects for select to anon, authenticated using (
 bucket_id='adventure-movies' and exists (
  select 1 from public.movie_catalog m where m.video_path=name and m.status='published' and m.access_mode='free' and m.rights_confirmed=true
 )
);
