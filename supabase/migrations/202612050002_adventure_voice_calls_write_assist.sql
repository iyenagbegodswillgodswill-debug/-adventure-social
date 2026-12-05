-- Adventure voice-note access and private call signaling.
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
drop policy if exists "Adventure call signaling: members read" on realtime.messages;
create policy "Adventure call signaling: members read" on realtime.messages for select to authenticated using (
 realtime.topic()='call-inbox:'||(select auth.uid())::text
 or (realtime.topic() like 'call-room:%' and exists(select 1 from public.direct_conversations c where c.id::text=substring(realtime.topic() from 11) and (c.participant_one=(select auth.uid()) or c.participant_two=(select auth.uid()))))
);
drop policy if exists "Adventure call signaling: conversation members publish" on realtime.messages;
create policy "Adventure call signaling: conversation members publish" on realtime.messages for insert to authenticated with check (
 (realtime.topic() like 'call-inbox:%' and exists(select 1 from public.direct_conversations c where c.id::text=payload->>'conversationId' and ((c.participant_one=(select auth.uid()) and c.participant_two::text=substring(realtime.topic() from 12)) or (c.participant_two=(select auth.uid()) and c.participant_one::text=substring(realtime.topic() from 12)))))
 or (realtime.topic() like 'call-room:%' and exists(select 1 from public.direct_conversations c where c.id::text=substring(realtime.topic() from 11) and (c.participant_one=(select auth.uid()) or c.participant_two=(select auth.uid()))))
);
