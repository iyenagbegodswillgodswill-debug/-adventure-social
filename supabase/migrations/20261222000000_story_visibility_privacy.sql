-- Keep story visibility consistent with private profiles, follows, blocks and account suspensions.
-- Stories remain available only while unexpired. Owners can view their own active stories;
-- the designated Adventure owner can review them; other members must be allowed to see
-- the author's profile and must not be blocked by or have blocked the author.

drop policy if exists "Members read active stories" on public.story_posts;
create policy "Members read active stories"
on public.story_posts
for select
to authenticated
using (
  expires_at > now()
  and (
    author_id = (select auth.uid())
    or (select private.is_admin())
    or (
      not (select private.member_is_suspended(story_posts.author_id))
      and not (select private.is_blocked_with(story_posts.author_id))
      and exists (
        select 1
        from public.profiles p
        where p.id = story_posts.author_id
          and p.is_discoverable = true
          and (
            p.is_private = false
            or exists (
              select 1
              from public.follows f
              where f.follower_id = (select auth.uid())
                and f.followed_id = story_posts.author_id
            )
          )
      )
    )
  )
);

-- Story files are stored in a private bucket. Apply the same visibility rules
-- to the underlying media so a signed-in member cannot bypass story-row privacy.
drop policy if exists "Members read active story media" on storage.objects;
create policy "Members read active story media"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'adventure-post-media'
  and exists (
    select 1
    from public.story_posts s
    where s.media_path = objects.name
      and s.expires_at > now()
      and (
        s.author_id = (select auth.uid())
        or (select private.is_admin())
        or (
          not (select private.member_is_suspended(s.author_id))
          and not (select private.is_blocked_with(s.author_id))
          and exists (
            select 1
            from public.profiles p
            where p.id = s.author_id
              and p.is_discoverable = true
              and (
                p.is_private = false
                or exists (
                  select 1
                  from public.follows f
                  where f.follower_id = (select auth.uid())
                    and f.followed_id = s.author_id
                )
              )
          )
        )
      )
  )
);
