# Adventure Feed Heartbeat — Safe Integration Plan

Last reviewed: 2026-12-24

## Product rule

The Feed is Adventure's central public showcase. Each feature keeps its own page, workflow, permissions, data model, moderation and controls. Suitable public content may also be represented in the Feed as a card that links back to its original feature.

**Preservation is mandatory:** do not remove, replace, rewrite, or bypass working feature workflows to make Feed integration easier. Prefer small additive adapters and explicit share/publish actions.

## Safety boundaries

- Never expose private messages, private profiles, drafts, private uploads, account/security events, or restricted content in the public Feed.
- Respect each source feature's visibility, publication status, moderation decision and row-level security.
- Only approved/published/active content is eligible, using the source feature's own status rules.
- A Feed card is a pointer/preview to the original item, not a second copy of its underlying content.
- Do not create duplicate posts rows just to make an item appear in the Feed.
- Preserve original ownership, engagement, takedown and moderation controls.
- Do not change Supabase schema, RLS, storage policies, authentication, or production settings as part of this planning stage.

## Existing Feed integrations confirmed in index.html

The current loadFeedExtras() already loads and renders:
- Adventure News items from the adventure-news-feed Edge Function.
- Approved music releases that have a music-video URL, from music_releases.
- Active Marketplace listings from marketplace_listings, including signed listing images and existing listing likes/comments.
- Published events from adventure_events.
- Approved Studio tracks from studio_tracks, with short-lived signed URLs from the private adventure-studio-audio bucket.
- Music discovery releases from the adventure-music-discovery Edge Function, currently surfaced in the music discovery strip.
- Curated movie/channel embeds and approved music-video cards.

The main member Feed remains based on published posts, with its existing visibility and RLS rules. Feed extras are loaded separately after the main Feed's first render; this separation should be preserved while integrations are improved.

## Feature coverage still requiring source-level verification

Before connecting any additional feature, inspect its existing save/publish workflow and confirm the exact table, status values, visibility rules, media storage and destination URL. This applies to:
- Movies and creator-submitted film/video content.
- Art House artwork and Photo Studio outputs.
- Games and any game achievements/activity.
- Communities, people/profile milestones and other public feature activity.
- Any remaining event, music or creator workflows not represented by the current Feed cards.

Do not guess table names or invent a parallel publishing model.

## Safe implementation sequence

1. **Baseline and inventory:** preserve a copy of the current behavior in source control; map each feature's actual public-content source and lifecycle.
2. **Coverage matrix:** record for each source whether it is already in Feed, partially represented, or not yet verified; document the exact eligibility and destination link.
3. **Smallest additive integration:** where a real public item is not represented, add a read-only Feed card or an explicit Share to Feed action that references the original item. Keep existing feature workflows unchanged.
4. **Regression checks:** verify the source feature still creates, edits, moderates and displays its content as before; verify Feed cards respect permissions and link to the original item.
5. **Mobile and live testing:** test signed-out and signed-in views, slow connections, missing media, expired signed URLs, and mobile navigation before considering an integration complete.

## Current state

This document records the safe integration approach and the initial Feed source audit only. No application code, database schema, RLS policy, storage policy, account setting or production deployment was changed as part of this audit.

## Non-negotiable acceptance test

A change is not complete merely because a new card appears in Feed. The original feature must still work exactly as before, private/restricted content must remain private, and the Feed must show only eligible public content without creating duplicate underlying records.