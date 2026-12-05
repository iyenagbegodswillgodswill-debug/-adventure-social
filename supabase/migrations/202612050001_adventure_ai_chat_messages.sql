create table if not exists public.adventure_ai_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index if not exists adventure_ai_messages_user_created_idx
  on public.adventure_ai_messages(user_id, created_at);
alter table public.adventure_ai_messages enable row level security;
drop policy if exists "Members read their own Adventure AI chat" on public.adventure_ai_messages;
create policy "Members read their own Adventure AI chat"
  on public.adventure_ai_messages for select to authenticated
  using ((select auth.uid()) = user_id);
revoke all on public.adventure_ai_messages from anon, authenticated;
grant select on public.adventure_ai_messages to authenticated;
grant all on public.adventure_ai_messages to service_role;
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='adventure_ai_messages') then
    alter publication supabase_realtime add table public.adventure_ai_messages;
  end if;
end $$;