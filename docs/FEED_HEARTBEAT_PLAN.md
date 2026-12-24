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
## Source audit — additional feature findings (2026-12-24)

| Feature | Existing source/workflow observed | Feed status | Safe next step |
| --- | --- | --- | --- |
| Movies | `movie_catalog` displays only `status=published` and `access_mode=free`; member uploads are stored in private `adventure-movies` storage and inserted as `status=pending` after rights confirmation. | Partial: Feed currently includes curated movie/channel embeds and music videos, but no verified read path for approved member-uploaded movie_catalog entries. | Add read-only cards for published/free catalogue entries only, linking to Movies. Never surface pending submissions or expose private storage paths; use signed URLs only if preview playback is required and approved. |
| Art House | Export/share creates one public image `posts` row with `media_type=image` and uploads the PNG to `adventure-post-media`. | Already integrated through the main posts Feed. | Preserve this exact workflow; do not create a second Art House feed record. Test its existing post and image upload together. |
| Photo Studio | Browser-only editing; note states the photo is not uploaded. Save exports an edited copy to the user's device. | No public Feed item by design. | Keep private local editing unchanged. If sharing is later desired, make it an explicit user action that uses the existing Feed composer, not automatic upload. |
| Game Center | Current page is a self-contained in-page game experience; no Supabase writes or score/achievement persistence found in inspected source. | No persistent public activity source verified. | Do not invent game activity or claim achievements. Consider a user-initiated share card only if an actual game result/share flow exists and user confirms it. |
| Explore — Communities | Public community query requires `status=active` and `visibility=public`; submissions are inserted with `status=pending`. | Not yet shown as Feed cards. | Potentially add public active community discovery cards, never pending/private communities. Confirm canonical community detail route before implementation. |
| Explore — Businesses | Business directory query requires `status=verified`; submissions are inserted with `status=pending`. | Not yet shown as Feed cards. | Potentially add verified business cards only, linking to the business destination. Never show pending submissions. |
| Explore — Events | Feed already reads `adventure_events` where `status=published`; Explore displays future published events. New submissions are pending. | Already partially integrated. | Keep current Feed integration; check whether the current Feed card covers all useful public event fields and links to the event detail destination. |
| People / profiles | People page reads discoverable profiles and public posts; it also searches active listings, approved music, published events and approved Studio tracks. | Profiles are discoverable through People; no verified profile activity-card integration beyond public posts. | Do not turn follows, private profile details or relationship changes into public Feed events. Only add explicit public profile milestones if the product already supports them. |

### Audit cautions

- Movie catalogue cards are the clearest missing integration candidate, but the card renderer and media URL handling must be checked against the existing Feed's HTML escaping, ordering, filter and click behavior before any code change.
- Communities and verified businesses have safe public eligibility filters in Explore, but their canonical detail routes and any existing Feed presentation must be verified before implementation.
- Game Center currently has no backend activity record in the inspected page. No fabricated activity should be added.
- Photo Studio is intentionally private/local. Preserve that privacy model.
- Art House already publishes directly to the main Feed. Preserve it exactly; do not add a second feed adapter for the same artwork.

## Next implementation gate

Before changing `index.html`, capture its current blob SHA and prepare a narrowly scoped additive change. Add one source at a time, beginning with published/free movie catalogue cards only after confirming the Feed's existing card composition, escaping helpers, category filters and destination route. Then run static checks and compare the original feature files to confirm they remain unchanged. Do not change backend policies or tables.
## First additive Feed integration completed (2026-12-24)

Published member movie catalogue entries are now represented in the main Feed:
- `index.html` reads only `movie_catalog` rows with `status=published` and `access_mode=free`.
- Cards show the title, optional poster, country, content type/genre and a short description, and link to the original Movies page entry.
- Added a dedicated Movies Feed filter and empty state.
- The integration does not fetch or expose the private `adventure-movies` video storage path. Playback and the original film workflow remain on the Movies page.
- Existing main posts query, other Feed extras and 1.2-second deferred extras loading remain in place.
- No movie upload, moderation, storage, feature page, database schema or RLS code was changed.

Implementation commit: `6615cd478204520db4367bbe3241488238738c37`.

Static source checks passed for: published/free-only eligibility, card-to-original-route link, Movies filter and empty state, preservation of the main posts query, preservation of existing News/Marketplace/Events/music-video/Studio extras, and preservation of deferred extras loading. The Movies, Art House, Photo Studio and Game Center source files were confirmed unchanged.

Not yet verified: live browser rendering, mobile layout, signed-in/signed-out runtime behavior, real catalogue records, or GitHub Pages deployment. Do not describe this integration as live-tested until those checks are completed.

## Feed video autoplay — 2026-12-24

The Feed now has an additive, in-view autoplay layer for eligible public video content:

- Member video posts, approved music-video links, curated official movie/channel embeds, and published/free movie catalogue entries with an authorised video or trailer source can play inline in the Feed.
- HTML5 videos start muted and inline; YouTube/Vimeo embeds are loaded only when they enter the viewing area and request muted autoplay.
- Playback is limited to the item currently in view. Items pause when scrolled away, and playback is paused when the document is backgrounded.
- Videos with no playable source remain poster/preview cards. Movie catalogue reads still require `status=published` and `access_mode=free`; member-uploaded movie files use short-lived signed URLs from the existing private `adventure-movies` bucket.
- No new post rows, database schema, RLS rules, storage policies, or feature workflows were created or changed.

Browser restrictions still apply: autoplay is muted by design, and a browser, publisher embed, reduced-motion preference, or data-saver setting may prevent autoplay. The user can use the player controls to enable sound or play manually.

Static source review is not a substitute for live device testing. Verify on iPhone and Android, signed-in and signed-out, with hosted uploads, YouTube/Vimeo trailers, slow connections, reduced-motion, data-saver and scroll-away pause behavior before treating this as fully validated.
