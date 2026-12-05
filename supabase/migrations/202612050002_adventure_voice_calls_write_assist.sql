-- Secure voice-note storage for conversation participants.
-- Private call signaling already has dedicated participant/block/eligibility policies.
drop policy if exists "Adventure voice notes: conversation members can read" on storage.objects;
create policy "Adventure voice notes: conversation members can read" on storage.objects for select to authenticated using (
 bucket_id='adventure-voice' and exists(select 1 from public.direct_conversations c where c.id::text=(storage.foldername(name))[1] and (c.participant_one=(select auth.uid()) or c.participant_two=(select auth.uid())))
);
drop policy if exists "Adventure voice notes: members upload their own" on storage.objects;
create policy "Adventure voice notes: members upload their own" on storage.objects for insert to authenticated with check (
 bucket_id='adventure-voice' and (storage.foldername(name))[2]=(select auth.uid())::text and exists(select 1 from public.direct_conversations c where c.id::text=(storage.foldername(name))[1] and (c.participant_one=(select auth.uid()) or c.participant_two=(select auth.uid())))
);
drop policy if exists "Adventure voice notes: owners delete their own" on storage.objects;
create policy "Adventure voice notes: owners delete their own" on storage.objects for delete to authenticated using (
 bucket_id='adventure-voice' and (storage.foldername(name))[2]=(select auth.uid())::text and exists(select 1 from public.direct_conversations c where c.id::text=(storage.foldername(name))[1] and (c.participant_one=(select auth.uid()) or c.participant_two=(select auth.uid())))
);
