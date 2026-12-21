# Adventure — Main App Roadmap

Last updated: 2026-11-25

Adventure is an Africa-first social platform connecting people, cultures, communities and opportunities. The current main app is a mobile-first web app. Public registration remains closed while the member experience, moderation, privacy and release tests are completed.

## Current foundation — implemented in source and database

- [x] Adventurers directory with discoverable real member profiles and clearly labelled sample fallback for anonymous preview visitors.
- [x] Member sign-in and profile editing; new registration remains disabled.
- [x] Follow/unfollow, block and profile reporting, plus account-page unblock management.
- [x] Text Feed for signed-in members.
- [x] Create text posts up to 2,000 characters.
- [x] Public or followers-only post visibility, enforced by RLS.
- [x] Like/unlike and comments, with database-maintained counters.
- [x] Post reporting connected to the private owner report queue, retaining a private snapshot of reported content.
- [x] Owner can reversibly hide/restore reported posts and comments with a written reason and audit log.
- [x] Restricted/suspended account interaction rules enforced by database policies.
- [x] Suspended authors' posts/comments hidden from other members.
- [x] Member account page displays own restriction reason/expiry and allows eligible members to submit an appeal.
- [x] Members can see their own appeal status and owner decision.
- [x] Published owner announcements appear on the public landing page.
- [x] Database structural checks pass for feed grants, RLS, triggers and single-owner guardrails.

## Next build phases

### Phase 2 — richer member profiles and media
- [ ] Add member profile detail pages and a safe profile-view route.
- [ ] Design avatar and image-post storage with private upload permissions, strict file type/size limits, safe delivery and deletion rules.
- [ ] Add photo posts only after Storage policies and moderation/report workflows are tested.
- [ ] Add profile and post editing controls with clear ownership rules.

### Phase 3 — Communities
- [ ] Community discovery and categories.
- [ ] Create/join/leave workflows and membership privacy.
- [ ] Community posts and owner/moderator controls with the same safety/reporting rules.
- [ ] Community rules and announcements that do not bypass platform-wide policies.

### Phase 4 — Adventure Shorts
- [ ] Decide supported video duration, file size, format and upload limits.
- [ ] Design storage, processing, playback, moderation and deletion before enabling video uploads.
- [ ] Add a vertical short-video browsing experience only after cost and bandwidth estimates are reviewed.
- [ ] No paid video service or add-on without explicit approval.

### Phase 5 — Messaging and notifications
- [x] Private one-to-one conversations with member discovery, block enforcement, spam controls and abuse reporting foundation.
- [x] Private voice-note recording, preview, upload and playback groundwork; text messages remain supported.
- [x] Optional browser speech-to-text assist with an explicit browser-processing notice; no paid AI provider is connected.
- [x] One-to-one audio/video call interface with incoming accept/decline, WebRTC signalling, mute, camera toggle and hang-up controls.
- [ ] Test actual two-member calls and verify private Realtime channel enforcement; STUN-only setup may need TURN for some networks.
- [ ] Add background/push call notifications only after consent and delivery costs are reviewed.
- [ ] Complete real two-member tests for text, voice, storage access, blocked users and mobile browser microphone support.
- [ ] Add AI-powered transcription, translation and message rewrite only after owner approval of provider, privacy boundaries and usage budget.
- [ ] Add in-app notifications for follows, comments, replies, appeals, announcements and messages.
- [ ] Add push notifications only after consent and delivery-provider costs are understood.

### Phase 6 — Discover Africa
- [ ] Build discovery categories for culture, places, events, creators and opportunities.
- [ ] Establish how listings are sourced, verified, reported and updated before publishing real-world claims.
- [ ] Add location-aware discovery only with clear user consent and privacy controls.

## Release gates

- [ ] Complete owner, ordinary-member, two-member and anonymous browser tests.
- [ ] Verify posts, comments, likes, follows, private profiles, blocks, suspensions and appeals under real authenticated sessions.
- [ ] Enable leaked-password protection and review Auth abuse controls.
- [ ] Complete Terms, Privacy, data retention, account deletion and policy acceptance/versioning.
- [ ] Test mobile layout, accessibility, slow connections, offline fallback and current deployment.
- [ ] Keep public registration closed until the owner explicitly approves launch.
- [ ] Do not enable paid services, paid AI, video infrastructure or nonzero recurring costs without explicit approval.

## Current scope limits

The Feed is text-only. Private voice messaging and one-to-one audio/video calling foundations are in place but require authenticated two-member browser testing. Calls currently rely on STUN and require both members to have Messages open; TURN and push notifications are not configured. Photo uploads, avatar uploads, Shorts/video and Communities remain future work. No AI provider is configured. The owner dashboard's AI features remain advisory-only and inactive without explicit provider approval.
 

## Africa-first expansion — initial roadmap
- [x] Create owner-reviewed marketplace listing foundation with pending/active/rejected/sold statuses and favourites data model.
- [x] Create owner-reviewed business profile foundation.
- [x] Create owner-reviewed public community and event submission foundations.
- [x] Create Marketplace, News discovery and Explore Africa pages; connect main navigation.
- [x] Add secure listing photos, product detail views, favourites and seller contact workflow.
- [x] Show approved product photos and seller attribution directly in the unified main Feed.
- [x] Link Feed product cards to the matching Marketplace listing and seller profile.
- [x] Add shared Marketplace product likes and comments across the Feed and Marketplace, protected by RLS.
- [ ] Add community member join/leave, private groups, community posts and group moderation.
- [ ] Add event RSVP, organiser contact, event reporting and calendar integration.
- [ ] Add verified business profile workflow, business insights and sponsored placements only after audience and disclosure controls exist.
- [ ] Build publisher-attributed, source-linked News feed with licensed/approved feeds and region/category filters.
- [ ] Add multilingual interface and translation only with explicit privacy and cost review.
- [ ] Add country-specific currency formatting and location filters; no precise location collection without consent.
- [ ] Add transactional payments, escrow, buyer protection and delivery partners only after legal, refund, fraud and provider-cost review.


## Music, creator tools and live roadmap — 2026-11-25
- [x] Create a rights-aware Music Hub foundation for owner-reviewed release metadata and official artist/rightsholder links.
- [x] Separate Music discovery (`music.html`) from the private browser creator workspace (`studio.html`).
- [ ] Expand artist profiles, country/genre charts, licensed previews, release follows and notifications.
- [ ] Add Music Shorts with artist/creator permissions and moderation-aware media handling.
- [ ] Expand Studio in tested stages: timeline editing, multitrack recording, MIDI/piano roll, licensed loops, vocal effects, pitch tools and private cloud project backup.
- [ ] Build Explore as a unified discovery surface across creators, music, Shorts, culture, communities, events, businesses and marketplace listings.
- [ ] Build real Live broadcasting only after selecting a reliable, cost-controlled WebRTC/SFU architecture, moderation controls and privacy design. Do not enable a paid streaming provider without explicit owner approval.
- [ ] Keep artist submissions private until owner approval; require proof/confirmation of rights and never scrape or redistribute copyrighted music.


### Feed and Music clarity pass — next milestone
- [x] Feed includes an approved Music Videos discovery filter and continues attempting public discovery content if member-post loading fails.
- [x] Music Hub has a dedicated approved Music Videos section, separate from the Voice & Music Studio.
- [ ] Verify News Edge Function/RSS availability in the live deployment; keep a visible retry/empty state when publishers are unavailable.
- [ ] Add audio media to Feed posts with storage/database size, MIME, duration and access controls; connect Music Studio exports to this safe upload path.
- [x] Simplify primary navigation and group secondary destinations without removing features.
- [ ] Add a simple first-time walkthrough for watching videos, discovering music, creating a song and sharing to Feed.
- [ ] Do not label videos as trending until real view/engagement data exists; use latest/featured labels until then.


### Member comfort pass
- [x] Main navigation now prioritises Home, Feed, Explore, Music and Messages, with secondary destinations grouped under More.
- [x] Consistent navigation added to Music Hub, Music Studio, Messages, Support and Account.
- [ ] Continue accessibility, keyboard, mobile layout and real-account usability testing before public launch.


## Unified Adventure Feed — cross-section content routing (2026-11-29)

The main Feed is the shared discovery stream. Existing integrations:
- Member text/photo/short-video posts are native Feed posts.
- News headlines are publisher-attributed read-only cards.
- Approved music-video releases appear as Music videos.
- Active/approved Marketplace listings appear as Marketplace cards.
- Published community events appear as Events cards.

Marketplace submissions remain pending and private until owner approval. Once active, they are automatically included in the main Feed. Feed-to-Marketplace and Marketplace-to-Feed links now target the matching listing and apply the Marketplace filter.

Not yet unified as publishable Feed content:
- Art House artwork is local-only; it needs a secure upload and publish workflow.
- Music Studio drafts are not public releases; approved releases need a shared publish record.
- Game Lounge is a directory of external games, not user-created posts.
- News, music videos and events currently appear as read-only cards; shared Feed reactions/comments are a later phase.

Next phase: one reusable “Share to Adventure Feed” flow for eligible content, with source-type labels, moderation and privacy rules, author attribution and deep links. Do not bypass existing approval gates or duplicate content records.
