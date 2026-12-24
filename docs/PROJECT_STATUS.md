# Adventure — Project Status

Last updated: 2026-11-25 (release-readiness source audit)

## Current milestone: Main app Phase 1 — text Feed + private messaging foundation

### Verified foundation
- [x] Separate public GitHub repository and Adventure-only Supabase project.
- [x] Mobile-first public preview, PWA shell, account page and opt-in profile discovery.
- [x] Profiles, follows, blocks and reports with row-level security.
- [x] Private owner registry, audit log and database-enforced single-owner authorization.
- [x] Owner dashboard with Overview, Reports & Safety, Members, Audit Activity, AI Operations and Rules & Policies Manager.
- [x] Public registration remains disabled.
- [x] Premium gold/red owner dashboard theme.
- [x] Private member account controls for Active / Restricted / Suspended, with reason, optional expiry and owner audit record.
- [x] Restriction enforcement on profile updates, follows, blocks and report submissions; suspended profiles are excluded from public discovery.
- [x] Owner member directory uses the owner-checked `admin_list_members` RPC and status changes use `admin_set_member_status`.
- [x] Private control table has RLS enabled and no direct anon/authenticated table access.
- [x] Exactly one owner row was confirmed.
- [x] Main app Feed now supports text posts, public/followers visibility, likes, comments and post reporting.
- [x] Database triggers maintain like/comment counts; clients cannot directly edit counters.
- [x] Member account page supports eligible appeals, displays the member's own restriction reason/expiry, and lists/unblocks accounts the member has blocked.
- [x] Published owner announcements are displayed on the public landing page.
- [x] Latest Pages workflow for commit `312339308f868897003d61c743f4538ae2fbc66e` completed successfully: run `45491662650`, including build and deploy jobs.

### AI Operations Manager — foundation installed, provider activation pending
- [x] Added the private `ai_operations_runs` audit table with RLS enabled and no direct anon/authenticated access.
- [x] Deployed JWT-protected Supabase Edge Function `adventure-ai-operations` (active, version 2); verifies the signed-in user and owner access before processing.
- [x] Added the AI Operations section to the owner dashboard with briefing, report-triage and private AI run-history actions.
- [x] AI prompt treats report contents as untrusted data; outputs are recommendations only and cannot change member/report status.
- [x] Dashboard, Edge Function source and database migration are saved in GitHub.
- [ ] AI generation is not active until the owner approves an AI provider and usage budget and the server-side `OPENAI_API_KEY` secret is configured. No provider calls are made without that secret.
- [x] Database-level owner/non-owner gate checks passed for the AI audit-history RPC (owner allowed; synthetic non-owner denied).
- [ ] Live browser session tests for owner/non-owner and a successful provider-backed test remain outstanding. The provider setup response is safely surfaced in the dashboard.

### Security review — still open
- [ ] Review and tighten the `private` schema USAGE grants for anon/authenticated without breaking existing RLS policy helper calls or public wrapper functions. Current inspection confirms both roles have USAGE; do not revoke until dependencies are mapped and regression-tested.
- [x] Removed the public RPC wrapper for `member_is_suspended`; the discovery RLS policy now calls the private helper directly. Verified the public wrapper is absent and the policy expression uses the private helper.
- [ ] Finish review of private-schema USAGE and helper execution grants; anonymous discovery regression test is still outstanding.
- [ ] Enable Supabase leaked-password protection after reviewing the available Auth setting and testing sign-in/reset behaviour. Security Advisor currently reports this one warning.
- [ ] Complete authenticated owner, ordinary-member and anonymous smoke tests using dedicated test accounts.
- [ ] Verify restriction, expiry and reinstatement behaviour end-to-end with a non-owner test account. Do not test by restricting a real member.

### AI Operations Manager — installed, provider inactive
- [x] JWT-protected `adventure-ai-operations` Edge Function is deployed and ACTIVE; owner gate, advisory-only operations and private run history are in place.
- [x] Owner dashboard includes AI briefing, report-triage recommendations and AI run history.
- [ ] No AI provider credential is configured. Provider calls remain unavailable until the owner explicitly approves provider, data-sharing boundaries and any usage cost.
- [ ] Authenticated owner/non-owner browser tests and provider-backed test remain outstanding.
- [x] AI cannot execute moderation, verification, member messaging or account-status actions.

### Remaining dashboard and release work
- [x] Report case records: private owner notes, rule mapping, priority, recorded decision and resolution summary.
- [x] Report status changes now use owner-checked RPCs and write audit records.
- [x] Appeals database and owner review centre; final decisions require written reasons and do not automatically change member account status.
- [x] Owner announcements manager with draft/publish/archive controls and database audit trigger.
- [x] Member-facing appeal submission and appeal-status display are connected in the member account page.
- [x] Public announcements display is connected to the landing page.
- [ ] Verification remains intentionally deferred until consent, non-sensitive collection, private storage, retention/deletion and appeal design are approved. Do not collect identity documents or biometrics yet.
- [x] Add aggregate analytics and database governance checks; [ ] add policy acceptance/version gates before enabling registration.
- [ ] Complete authenticated owner, ordinary-member and anonymous end-to-end browser tests.
- [ ] Finalise legal Terms and Privacy details before launch.

## Adventure Admin — Google Analytics visitor reporting (2026-12-24)

- [x] Added a dedicated Google Analytics visitor panel inside the existing owner-only Analytics & system checks view.
- [x] Added a JWT-protected `adventure-visitor-analytics` Edge Function (ACTIVE, version 1). It calls the GA4 Data API server-side and first checks the existing owner-only `admin_overview` RPC; no Google credentials are exposed to the browser.
- [x] The report is designed to show 7-day active visitors, new visitors, sessions, realtime active users, daily trend, acquisition sources, countries and device categories.
- [x] Source code is stored at `supabase/functions/adventure-visitor-analytics/index.ts`; admin UI is in `admin.html`.
- [ ] Google service-account access is not configured yet. Add the server-side Edge Function secrets `GA4_PROPERTY_ID` (Adventure GA4 property ID: `571054633`) and `GOOGLE_SERVICE_ACCOUNT_JSON`. Enable the Google Analytics Data API and grant the service-account email Viewer access to the Adventure GA4 property first.
- [ ] After secrets are configured, test with the owner account and confirm the dashboard displays real GA4 reports. The panel deliberately shows a setup message rather than fabricated visitor numbers until the connection succeeds.
- [ ] Verify GitHub Pages deployment and mobile dashboard rendering.

## Messaging experience — WhatsApp-inspired refresh (2026-12-24)

- [x] Preserved the existing private messaging backend and direct-message data model.
- [x] Explore now provides a visible directory for People, Communities, Businesses, Events, Marketplace, News, Music Hub, Movies, Game Center, Music Studio, Art House, Photo Studio, Create Centre and Messages; each opens its own existing destination.
- [x] Community, Business and Event directory shortcuts activate the correct existing Explore tab, rather than linking to a hidden panel.
- [x] Fixed the audio/video Call menu so it opens, closes on outside tap/Escape and closes when a chat is opened; New Chat now opens/closes the member directory, which stays out of the way until requested, and chat search no longer triggers member search at the same time.
- [x] Refined the chat list with a clear Chats heading, New chat shortcut, local conversation search, member search, latest-message previews and compact timestamps.
- [x] Added Enter-to-send with Shift+Enter for a new line and an expanding message composer.
- [x] Kept voice-note recording and playback, voice-to-text, AI writing assist, personal chat wallpapers, reporting/blocking and existing audio/video call flows.
- [x] Preserved the centre Create/Add destination and made its heart-with-plus mark the Adventure signature action: a soft cycling colour gradient with a gentle pulse, plus a reduced-motion-safe static treatment. The button still opens the existing `create.html` workflow.
- [x] On phones, opening a conversation now uses the full-screen chat layout and hides the five-tab navigation and floating notification shortcut so they do not cover the message composer.
- [x] No database schema, RLS, storage policy, authentication, call signalling or existing message workflow was changed.
- [ ] Still required: live two-member testing for chat search, new conversations, realtime delivery, voice notes, audio/video calls, mobile keyboard/safe-area behaviour and signed-in/signed-out access.
- [ ] Read receipts, delivered ticks, online/last-seen presence, media/file attachments, group chats and message edit/delete/reactions are not claimed as implemented; these require separate backend/product work and testing before they can be promised.

## Deployment and release
- [x] GitHub Pages configured from `main` / root.
- [x] Latest known deployment run `45491662650` succeeded for commit `312339308f868897003d61c743f4538ae2fbc66e`.
- [ ] Verify the latest owner dashboard deployment after latest owner dashboard commit `52578dce374ecd18d98954f0e4c89ed3e10df5f4`; visually inspect desktop/mobile and complete authenticated owner/non-owner smoke tests.
- [ ] Keep public registration closed and the site in preview until security, privacy, moderation and release checks pass.

## Safety and cost guardrails
Adventure is separate from Mktradehome, Data2Coin and BIGMK Furniture. The Supabase project is on the Free plan; future usage, storage, bandwidth or optional services may still incur costs. Do not upgrade, enable paid add-ons or accept nonzero costs without explicit approval.

Never place service-role keys, database passwords, AI provider keys or other secrets in browser code or the public repository. Never invite real members or collect real personal information until release gates are complete. Do not use facial recognition or biometric identity matching. Do not claim AI is active until a provider is configured, the server-side function is deployed and tested, and its owner controls are verified.

## Working documents
- Owner AI roadmap: `docs/OWNER_MANAGEMENT_AI_PLAN.md`
- Owner bootstrap guide: `docs/ADMIN_OWNER_BOOTSTRAP.md`


## Community Rules & Terms/Policies — owner manager added
- [x] Created public `policies.html`, linked from the homepage footer.
- [x] Added a database-backed Community Guidelines catalogue with eight stable rule IDs, severity labels, examples, versions and rule-specific graduated penalty ladders.
- [x] Added versioned Terms of Service, Privacy Policy and Community Guidelines document records.
- [x] Public policy tables are read-only for members/anonymous visitors; owner-only database policies govern management.
- [x] Added Rules & Policies Manager inside the existing owner dashboard: edit rules, examples, severity, penalty ladders and policy drafts; publish/retire supported records.
- [x] Policy catalogue changes create private owner audit entries through a database trigger.
- [x] Audit trigger migration is saved in `supabase/migrations/20261124235000_adventure_policy_catalogue_audit.sql`.
- [x] Terms and Privacy activation is deliberately locked until their missing legal/privacy details are finalised.
- [x] All policy records currently have `preview` status. The page clearly states that these are drafts, not effective member contracts or automatic enforcement settings.
- [ ] Finalise and owner-approve legal Terms and Privacy details before launch, including controller/contact details, retention, deletion, lawful bases and jurisdiction.
- [ ] Add member acceptance records and require acceptance of the current policy version before member features/registration are enabled.
- [x] Add report-to-rule linking, private case notes, appeals and owner-reviewed case decisions; evidence uploads remain intentionally disabled.
- [ ] Add tested AI classification recommendations and repeat-offender review; keep all consequential enforcement owner-approved.
- [ ] Do not enable automatic penalties until rule wording, thresholds, appeal handling and false-positive safeguards are approved and tested.
- [ ] Keep public registration closed.


## Owner dashboard expansion — 2026-11-24
- [x] Added report case workflow with rule linkage, priority, private notes, resolution summary and owner-recorded decision.
- [x] Added appeal review queue and written owner decisions; review does not silently reinstate or suspend a member.
- [x] Added owner announcements manager with draft, publish and archive; announcements are public-read only when published.
- [x] Added database audit entries for report status changes, report case edits, appeal reviews and announcement changes.
- [x] Reworked exposed owner RPCs as SECURITY INVOKER wrappers calling owner-checking private SECURITY DEFINER helpers; Supabase Security Advisor no longer flags those five public RPCs.
- [x] Split catalogue SELECT and owner write policies to avoid duplicate permissive SELECT policies.
- [x] Added supporting indexes for new foreign keys.
- [x] Added aggregate 7-day/30-day activity metrics and owner-only database governance checks; no individual member content is exposed in analytics.
- [x] Verified one owner, eight rules, three policy documents, case, appeal, moderation and analytics RPCs, RLS on new public tables, and no remaining security findings except leaked-password protection.
- [ ] Live authenticated UI smoke tests still required; a source/database check is not a substitute for signing in as owner and non-owner.
- [ ] Latest Pages workflow is still queued; verify its final deployment result before relying on the live UI.
- [ ] Latest performance advisor reports only unused-index notices in the current low-traffic database; no unindexed foreign keys remain.

- [x] Analytics migration `20261124223619_adventure_owner_analytics_health.sql` saved in GitHub and applied to Supabase.


## Main app — Phase 1 Feed foundation — 2026-11-24
- [x] Added `posts`, `post_likes` and `post_comments` with RLS and least-privilege grants.
- [x] Added public/followers visibility checks, block-aware visibility and suspension hiding.
- [x] Added database-maintained like/comment counters and timestamp updates.
- [x] Restricted members cannot publish, like, comment or report; the account page explains the recorded restriction and provides appeal access when eligible.
- [x] Added post reporting with private report-time content snapshots, so owner review retains evidence even if the original post is deleted.
- [x] Added owner-approved reversible hide/restore for reported posts and comments, with reason required and audit logging; authors can see the moderation reason on their own hidden content.
- [x] Added owner moderation RPC as a SECURITY INVOKER wrapper; non-owner access was tested and denied.
- [x] Connected the member Feed, text composer, likes, comments, reporting and delete-own-post action in `index.html`.
- [x] Connected published announcements to the landing page.
- [x] Added appeal submission/history to `account.html`.
- [x] Added `supabase/tests/adventure_social_feed_security_checks.sql`; live structural checks passed, including RLS, table grants, RPC security mode, one-owner count, counter triggers, report snapshots and self-service block listing.
- [x] Reconciled all 35 repository migration filenames with the live Supabase migration history; removed duplicate files that could have reintroduced the public suspension helper.
- [x] Updated PWA service worker to cache the new member account/policy pages and use cache v2.
- [x] Added indexes for the two content-moderation actor foreign keys; the performance advisor now reports zero unindexed foreign keys.
- [x] JavaScript syntax checks passed for `index.html`, `account.html` and `admin.html`; static UI reference checks passed.
- [ ] Real owner/member browser tests and a two-member privacy/block/follow test remain outstanding.
- [ ] Complete real owner/member browser tests and mobile/desktop smoke tests against the current Pages deployment.
- [x] Private one-to-one text and voice messaging foundation; audio/video calling UI and private WebRTC signalling added, pending two-member call tests.
- [ ] Photo/avatar uploads, Shorts/video, Communities and push notifications remain future work.
- [ ] Public registration remains closed; no AI provider or paid service has been enabled.

Roadmap: `docs/MAIN_APP_ROADMAP.md`. Data model review: `docs/DATA_MODEL_AND_RLS_REVIEW.md`.


### Private voice messaging — foundation added (2026-11-24)
- [x] Added `message_type`, private media path and duration metadata to direct messages; existing text messages remain compatible.
- [x] Created private `adventure-voice` Storage bucket with a 3 MB upload limit and audio-only MIME allowlist.
- [x] Storage upload/listen/delete policies scope files to conversation participants and the sender's own upload path.
- [x] Messages page adds microphone recording, local playback preview, discard, voice-note send/playback and optional browser speech-to-text.
- [x] Voice-to-text is optional and asks before using the browser speech-recognition service; no AI provider key or paid AI calls were added.
- [ ] Test real two-member voice upload/playback, blocked-member access, browser microphone permissions and speech-to-text on supported browsers before calling this production-ready.
- [ ] Full AI-powered transcription, translation or message rewrite remains inactive until the owner approves an AI provider, data-sharing scope and any usage budget.

- [x] Voice-message migration is aligned with the live migration history.
- [x] Voice schema, private bucket, 3 Storage policies and message metadata verified in the live database; Messages JavaScript syntax and static DOM selectors pass.
- [x] Voice messaging Pages deployment workflow `45508580168` completed successfully.


### Private audio/video calls — foundation added (2026-11-24)
- [x] Added one-to-one audio and video call controls to the Messages conversation header.
- [x] Added incoming-call screen with accept/decline, outgoing-call timeout, mute, camera toggle and hang-up controls.
- [x] Added WebRTC peer connection and Supabase private Realtime broadcast signalling for offers, answers, ICE candidates and call state.
- [x] Added four Realtime RLS policies scoped to the conversation participants, active member status and block checks; call invitation policy is separately hardened against blocked members.
- [x] Call signalling policies and migration history are present in the live Supabase database; messages.html JavaScript syntax and static selector checks pass.
- [ ] Confirm Supabase Realtime Allow public access is disabled so private-channel RLS is enforced.
- [ ] Test actual two-member incoming/outgoing calls, microphone/camera permissions, decline, busy, disconnect and blocked-member denial on mobile and desktop.
- [ ] Current WebRTC configuration uses STUN only. A TURN relay may be needed for restrictive mobile/Wi-Fi networks; do not add a paid relay without owner approval.
- [ ] Calls require both members to have Adventure Messages open; background/push incoming-call notifications are not implemented.


## Africa-first expansion — marketplace, business, communities and events (2026-11-25)
- [x] Added Marketplace listings and favourites tables with RLS; new listings are private/pending until owner approval.
- [x] Added business profile submissions; public profiles require owner approval and use a verified status.
- [x] Added community-space submissions; public community spaces require owner approval.
- [x] Added event submissions; events are not public until owner approval.
- [x] Added an owner-only review queue for pending products, businesses, communities and events.
- [x] Added a Marketplace preview page with listing submission, category/country filters and safety notices. In-app payments, escrow and delivery are not enabled.
- [x] Added News discovery page linking to external publisher coverage and topic searches; it does not fabricate headlines or republish article text.
- [x] Added Explore Africa page for community, business and event discovery/submission.
- [x] Connected News, Marketplace and Explore Africa from the main navigation.
- [x] Saved migration `20261124234514_adventure_marketplace_communities_events_foundation.sql` and applied it to the Adventure Supabase project.
- [x] Added database audit triggers for owner approval/rejection of products, business profiles, communities and events; audit migration `20261124234931_adventure_growth_moderation_audit.sql` applied.
- [ ] Add moderated image uploads for marketplace listings and business profiles; image_path is metadata only until secure storage upload and delivery are implemented.
- [ ] Add seller listing management, favourites UI, product detail pages, and a safe member-to-seller conversation handoff.
- [ ] Add community membership, posts, moderators and private-community access checks.
- [ ] Add event RSVP and event reporting.
- [ ] Build a sourced, refreshable news feed using publisher-approved RSS/API sources and attribution; current page opens external coverage instead of embedding live headlines.
- [ ] Browser QA for owner approval, member submission and anonymous public browsing remains required.
- [ ] Registration remains closed. No payments, paid APIs, paid AI, paid storage or paid services were enabled.

- [x] Restricted business and event external links to HTTP(S) URLs at database level; migration `20261124235025_adventure_growth_external_url_validation.sql` applied.

- [x] Updated PWA shell cache to v4 to include News, Marketplace and Explore Africa; repaired an existing malformed service-worker entry and confirmed JavaScript syntax.

## In-app notifications — 2026-11-24
- [x] Added private per-member notification inbox for new follows, post likes, post comments and direct messages.
- [x] Notifications are generated by database triggers; members can only read their own notifications and update only their own read flag.
- [x] Added Notifications page and connected the homepage notification icon; post activity links open the Feed and message alerts open Messages.
- [x] Added Notifications page to the PWA shell cache.
- [x] Applied migration `20261124235214_adventure_member_in_app_notifications.sql` and saved it in GitHub.
- [ ] Test notifications using two authenticated member accounts, including self-actions, blocks, unread counts and read state.
- [ ] Add reply notifications, notification preferences and optional push notifications after consent and cost review.


## In-app African News reader — 2026-11-25
- [x] Replaced Google News topic links and external search redirects with an in-app headline feed, filters, search, and story reader.
- [x] Deployed public read-only Edge Function `adventure-news-feed` (JWT verification disabled intentionally because headlines are public; GET/OPTIONS only; no database writes or secrets).
- [x] Feed aggregates publisher RSS headlines and short descriptions from BBC News Africa, Africanews, Premium Times, The Guardian Africa and France 24 Africa; deduplicates and sorts by publication date.
- [x] Feed response uses a short in-memory cache and HTTP cache headers to reduce upstream requests.
- [x] Story cards open an in-app reading panel with publisher attribution and the RSS summary; opening the original publisher is an explicit optional action.
- [x] News page uses the Adventure Edge Function through the project's publishable key; no paid news API or AI provider is used.
- [x] Saved Edge Function source at `supabase/functions/adventure-news-feed/index.ts`.
- [x] Updated service worker cache to v6.
- [ ] Verify live feed response and real mobile/desktop browsing after Pages deployment; external RSS providers may occasionally be unavailable or change feed formats.
- [ ] Expand country-specific reporting and editorial review as the news section grows. Do not republish full copyrighted articles or imply publisher endorsement.


## Unified Adventure Feed — 2026-11-25
- [x] Expanded the main member Feed to mix community posts with publisher-attributed African news, active Marketplace listings and published events in one chronological scroll.
- [x] Added Feed type filters: Everything, People, News, Marketplace and Events; existing Latest, Following and My posts controls remain.
- [x] News items display in-feed with publisher and summary; a member can expand source details and deliberately choose the original report.
- [x] Marketplace cards link to the in-app Marketplace; event cards link to Explore Africa.
- [x] Feed pulls public content through existing RLS and the public news Edge Function; no new public write access or admin role added.
- [x] Updated service worker cache to v8.
- [ ] Photo and video post uploads/player are not yet implemented. Current social post schema and composer are text-only; build secure media storage, moderation-aware media visibility, upload limits and feed playback before advertising video support.
- [ ] Add richer in-app article reading where publisher licensing permits; current feed shows headline/short RSS summary and source link.
- [ ] Verify mixed feed against signed-in member accounts, mobile layouts, and live RSS provider responses after Pages deployment.


## Customer Support Centre — 2026-11-25
- [x] Added private support tickets and threaded member/support replies in Supabase with row-level security.
- [x] Members can create and read only their own tickets; the designated owner can review all tickets and reply from the private owner dashboard.
- [x] Added ticket categories, status tracking and timestamps; member conversations remain private.
- [x] Added Adventure Support page, navigation link and PWA app-shell caching.
- [x] Public registration remains closed; support ticket creation requires an authenticated, eligible member.
- [ ] Test member-to-owner ticket lifecycle with two real accounts, including closed-ticket behavior and unauthorized cross-member access.
- [ ] Add response-time targets, support macros, knowledge-base search and operational escalation after initial testing.
- [ ] Do not promise 24/7 support or guaranteed response times until staffing is established.

## Next product build stages
- [ ] Secure photo/video uploads and in-feed playback, including moderation-aware access and private staging.
- [ ] Short-video recording studio with camera capture, editing, accessible captions, safe filter processing and draft publishing.
- [ ] Creator Hub, community membership and moderation, event RSVP, seller management and product detail/contact flows.
- [ ] Verify news feed reliability and improve country coverage with attributed sources.
- [ ] Full owner/member/mobile browser QA and release checklist before public launch.

### Adventure photo and Shorts media foundation — 2026-11-25
- [x] Added optional photo/video metadata to posts without changing existing text-only posts.
- [x] Created private `adventure-post-media` Storage bucket, 25 MB maximum object size and JPEG/PNG/WebP/MP4/WebM allowlist.
- [x] Storage RLS checks post ownership for uploads and post visibility/moderation/block/follower access for downloads; authors and owner can delete objects.
- [x] Feed composer supports photo/video file selection, photo filters baked into JPEG output, file-size/type checks and 60-second video duration validation.
- [x] Added an in-app Shorts camera recorder using MediaRecorder and canvas filter rendering; camera video filters are baked into recorded clips. Video posts play inline with user-controlled controls and no autoplay.
- [x] Added Photos and Short videos Feed filters. Existing text-only posts remain supported.
- [ ] Verify real phone camera/microphone capture, iOS Safari MP4 recording, Android WebM recording, media uploads, signed playback URLs, follower visibility and moderation-hidden media.
- [ ] Add trim/crop, captions, drafts, accessibility review, media reporting and orphaned-object cleanup before public release.
- [ ] Confirm actual Storage usage and Free-plan quotas; do not upgrade or enable paid services without explicit approval.

- [x] Added covering indexes for Adventure events, communities, marketplace favourites, notification actors and support-message sender foreign keys; migration `20261125012000_adventure_growth_support_foreign_key_indexes.sql` applied.


## Adventure Voice & Music Studio — first creator workspace
- [x] Added `music.html`, a mobile-friendly browser studio with microphone vocal recording, audio-file import, a 16-step kick/snare/hi-hat beat maker, multi-track playback, per-track volume/mute/remove controls, master volume and low-pass warmth control.
- [x] Added local project save/load using IndexedDB on the current device and stereo WAV mix export using browser audio rendering.
- [x] Added Music Studio to the main Adventure navigation and PWA app-shell cache v11.
- [ ] Verify microphone recording, audio decoding, IndexedDB save/restore and WAV export on current iOS Safari, Android Chrome and desktop browsers.
- [ ] Current projects are stored only in the current browser/device; cloud project sync and private cross-device backups are not implemented yet.
- [ ] This is a starter production workspace, not yet a full commercial DAW: advanced pitch correction/Auto-Tune, MIDI instruments, piano roll, detailed timeline editing, vocal comping, professional mastering, collaboration and cloud storage remain future stages.
- [ ] Add artist profiles, rights/permission records, owner-reviewed release submissions and an in-app Music discovery catalogue before public releases.
- [ ] Keep all studio work private by default; public registration stays closed; no paid services, audio APIs or AI provider have been enabled.


## Adventure Music Hub — rights-aware African release discovery
- [x] Added `music_releases` with artist/release metadata, genre, country, release date, rights statement, rights-confirmation gate and pending/approved/rejected/removed moderation states.
- [x] Enabled RLS: only approved releases are public; submitters can see their own submissions; owner can review; submissions require an eligible signed-in member and explicit rights confirmation.
- [x] Added Music Hub page with search, genre/country filters, release cards and official external listening/music-video destinations.
- [x] Kept music audio on artist/rightsholder-authorised destinations; Adventure does not scrape, copy or host commercial songs in this phase.
- [x] Added owner review queue for pending Music Hub submissions.
- [x] Preserved the existing browser-based creator workspace as `studio.html`; `music.html` is now the discovery hub.
- [x] Added both pages to main navigation and PWA cache v12.
- [ ] Verify anonymous public browsing, member submission, owner approval/rejection and official link safety with real sessions.
- [ ] Add licensed/artist-authorised audio previews, artist profiles, charts, Music Shorts integration and release notifications after rights and storage workflows are designed.
- [ ] Keep public registration closed; no paid audio service, streaming provider or AI provider was enabled.


## Feed and Music usability correction — 2026-11-25
- [x] Added an Adventure Feed filter for approved Music Hub video submissions.
- [x] Feed now loads approved music-video links alongside news, marketplace listings and events.
- [x] If the member-post query fails, the Feed still attempts to show public discovery items instead of returning early with an empty screen.
- [x] Music Hub now has a dedicated Music Videos section with embedded YouTube/Vimeo player support for approved official links; other official destinations remain external links.
- [ ] No approved music releases or music-video submissions were present when this change was made, so the new video sections will show an honest empty-state message until rights-confirmed content is submitted and owner-approved.
- [ ] Verify the deployed News Edge Function returns current headlines and fix upstream feed/parser/deployment issues if it returns no items. A web fetch attempt could not access the function endpoint, so live headline availability is not yet confirmed.
- [ ] Add audio post support so artists can export a vocal/song from Music Studio and publish it to the Feed. Current post media schema and composer support photos/videos only; do not describe audio publishing as complete.
- [ ] Simplify global navigation and first-time-user guidance in a separate UI pass without removing existing features.


## Member comfort and navigation pass — 2026-11-25
- [x] Simplified the main navigation to Home, Feed, Explore, Music, Messages and a More menu for News, Marketplace, Music Studio, Notifications, Help and Account.
- [x] Removed an outdated notification click message that incorrectly said notifications were not available.
- [x] Added consistent navigation to the Music Hub, Music Studio, Messages, Support and Account pages.
- [x] Bumped the PWA app-shell cache to v13 so returning visitors can receive the updated navigation.
- [ ] Verify navigation, dropdown usability, keyboard access and small-screen layouts on real mobile browsers.
- [ ] Verify all core features using real owner/member accounts; deployment and source checks alone do not establish end-to-end correctness.

- [x] Replaced the generic empty Feed message with clear, section-specific guidance and useful next steps for Music Videos, News, Marketplace, Events and new member posts.


## Icon-first navigation — 2026-11-25
- [x] Replaced text-heavy page navigation with a consistent icon-first bottom navigation on Home, Feed, Explore, Music and Messages.
- [x] Added an icon grid under More for News, Marketplace, Music Studio, Notifications, Help and Account.
- [x] Added accessible labels for navigation controls and a safe-area-aware mobile bottom bar.
- [x] Refreshed the PWA cache to v14.
- [ ] Verify all icon destinations, active states, dropdown behavior, keyboard access and mobile layouts on real devices before public launch.


## Premium navigation visual refinement — 2026-11-24
- [x] Replaced emoji navigation artwork with consistent inline SVG line icons across the ten member-facing pages.
- [x] Restyled the fixed navigation as a clean, white, Instagram-inspired mobile tab bar with restrained active states, readable labels, safe-area spacing and a refined More panel.
- [x] Preserved existing navigation destinations and page routing; no feature or security behavior was intentionally changed.
- [x] Bumped the service-worker cache to v15 so returning app users can receive the refreshed shell.
- [ ] Verify the new navigation on real mobile devices and confirm all routes after deployment.


## Instagram-inspired feed and create navigation — 2026-11-25
- [x] Made the Home destination open the unified, chronological feed by default.
- [x] Added a centered plus action to the bottom navigation; signed-in members are taken to the existing Shorts camera workflow, with the composer available for caption and sharing.
- [x] Refined the feed into a single-column, media-forward scrolling timeline for mixed posts, photos, videos and supported feed extras.
- [x] Kept Explore, Messages and Profile as direct bottom-navigation destinations and preserved existing post visibility, moderation and media upload rules.
- [x] Bumped the service-worker cache to v16.
- [ ] Verify camera permission, Short recording/upload, and feed behavior on real mobile devices after deployment.


### Cache refresh correction — 2026-11-25
- Follow-up verification found the service-worker cache name was still `adventure-preview-v15` despite the earlier navigation update note. Corrected it to `adventure-preview-v16` in commit `812eabe55a094f41315e56519c4cad14b548a027` so installed clients can activate the refreshed app shell. This correction is committed; Pages deployment status must still be verified separately.


## Immersive Shorts playback — 2026-11-25
- [x] Converted member video posts in the unified Feed into tall, immersive vertical video cards while leaving text and photo posts in the same chronological feed.
- [x] Added viewport-aware playback: eligible Shorts start muted only when substantially visible and pause when scrolled away.
- [x] Added native video controls, an explicit sound toggle, and vertical scroll snapping at Short cards.
- [x] Respects reduced-motion preferences and browser data-saver mode by avoiding automatic playback.
- [x] Preserved existing signed media URLs, post visibility, reporting, moderation, likes, comments and owner/member permissions.
- [x] Kept the centered plus button connected to the existing signed-in Shorts camera workflow.
- [ ] Verify actual vertical playback, sound, controls, iOS Safari camera recording, Android playback, signed media URLs and scroll behavior on real devices.
- [ ] Confirm GitHub Pages deployment of the latest commits before asking members to test the live experience; code saved to GitHub is not proof of a successful deployment.
- [ ] The current implementation is an immersive mixed-feed video experience; advanced creator editing, trim/captions, and dedicated swipe-only Reels mode remain future work.


## Personal home colours — 2026-11-25
- [x] Set Adventure Home's default appearance to a dark black/charcoal base with red accents.
- [x] Added a Home header appearance control with six accent choices: red, blue, green, purple, orange and pink.
- [x] Each browser saves its own selected accent locally; no account data or cross-user settings are changed.
- [ ] Verify colour contrast and appearance on mobile/desktop after Pages deployment.


## Shared member experience refresh — 2026-11-25
- [x] Added a shared charcoal member theme with a brighter red accent and six preserved accent choices.
- [x] Added a dedicated member Settings page with appearance selection plus clear routes to existing Account and Notifications controls.
- [x] Linked the shared theme loader and stylesheet across Home, Account, Explore, Marketplace, Messages, Music, News, Notifications, Policies, Studio and Support.
- [x] Replaced the central Home create plus with a heart symbol while retaining the existing Create a Short button ID and action handler.
- [x] Bumped the service-worker cache to `adventure-preview-v17` and added Settings plus shared theme assets to the app shell.
- [ ] Verify all page layouts, contrast, settings persistence, heart-button Shorts flow and deployment on real iOS/Android browsers.
- [ ] Settings appearance is browser-local; privacy/account security and device push controls are not represented as functional toggles until backend support exists.


## Visual redesign — approved direction and plan
- [x] Approved visual direction: unique Adventure design inspired by the supplied reference, with a deep black/charcoal foundation, warm gold platform identity, and subtle red details.
- [x] Preserved requirement: retain the existing six personal accent choices as optional customisation; gold is the platform identity, not a forced replacement for personal accents.
- [x] Added `docs/ADVENTURE_VISUAL_REDESIGN_PLAN.md` with page-by-page scope, phased rollout, functionality safeguards, and testing gates.
- [x] Phase 1 foundation started: replaced the previous shared member theme with the premium black/charcoal and warm-gold system, retaining all six personal accent preferences as secondary customisation.
- [x] Replaced the old green compass placeholder app icon with a black, gold compass-inspired Adventure mark and restrained red north marker.
- [x] Updated the PWA manifest brand colours and Home browser theme colour; bumped the service-worker cache to `adventure-preview-v18`.
- [ ] Page-by-page visual QA and regression checks are still required. This first batch establishes shared design tokens and brand assets; it is not the complete screen redesign.
- [ ] Keep backend, authentication, RLS, database, routes, event handlers, media flows, and owner permissions unchanged during the visual pass.


## Premium visual redesign — Phase 1 started
- [x] Approved brand direction: deep black/charcoal, warm gold, subtle crimson details; retain six personal accent choices.
- [x] Replaced the Adventure app icon with a scalable SVG compass/road-inspired letter A; existing favicon and app-shell paths remain unchanged.
- [x] Began the Home/discovery page visual refresh using scoped CSS for header, hero, cards, filters, and bottom navigation. Existing markup, IDs, handlers, navigation destinations, and data logic were not intentionally changed.
- [x] Incremented the service-worker cache to `adventure-preview-v19` so the updated icon and stylesheet can refresh.
- [ ] Run the repository's automated script checks and inspect the deployed Home screen on desktop/mobile. No real-device visual or interaction test has been completed in this change.
- [ ] Continue the redesign page by page only after reviewing the Home result; preserve all existing functionality and personal accent settings.


## Adventure premium visual rollout — next pages
- [x] Extended the shared black/charcoal, warm-gold and subtle-crimson design to Explore and member Account surfaces using scoped CSS only.
- [x] Preserved existing page markup, controls, form names, event handlers and backend calls in this styling pass.
- [x] Incremented the service-worker cache to `adventure-preview-v20` to refresh the shared stylesheet.
- [ ] Inspect Home, Explore and Account visually on desktop and mobile; automated script checks do not replace browser/device interaction tests.


## Premium member-page visual rollout — 2026-11-24
- [x] Extended the shared black/charcoal, warm-gold and restrained-crimson design to Messages, Music Hub, Marketplace, News, Notifications, Support and other shared card/form surfaces using presentation-only CSS.
- [x] Kept the central crimson Add Heart action visually distinct and preserved its existing create/Shorts handler and destination.
- [x] Kept existing markup, IDs, routes, form controls, event handlers, authentication, Supabase calls, RLS and storage behavior unchanged in this styling pass.
- [x] Refreshed the PWA app-shell cache to `adventure-preview-v21`.
- [ ] Verify every page visually at desktop and narrow mobile sizes; CSS selector coverage is not a substitute for real-browser inspection.
- [ ] Exercise messaging, calls, Music Hub submissions, Marketplace actions, News reader, notifications, support tickets, settings and owner flows with appropriate test accounts before launch.
- [ ] The exact reference image is not available in this work session; this batch follows the approved Adventure black/gold/red design plan and must be compared against the reference when it is available.


## Adventure Music Studio — original sound library foundation — 2026-11-24
- [x] Added an in-browser Adventure Sound Library with eight original synthesized loop types: deep bass, log drum, warm keys, bright pluck, marimba, dream pad, guitar-style pluck and soft bell.
- [x] Members can preview a loop or add it as a separate editable session track; generated loops follow the Studio BPM and selected bar count.
- [x] Preserved existing vocal recording, audio import, drum sequencer, track controls, local project save/load and WAV export code paths.
- [x] Refreshed the PWA app-shell cache to `adventure-preview-v22`.
- [ ] Run automated script checks and test generated sound preview, track addition, playback, save/load and WAV export across supported browsers.
- [ ] This is an original synthesized starter library, not an unlimited catalogue of recorded instruments or commercial samples. Add more sound families, genre presets, licensed sample packs and cloud project storage only after rights, storage and moderation workflows are designed.
- [ ] Keep projects private by default; no paid sound provider, external audio API or copyrighted sample library was added.


## Adventure online genre-based Beat & Sound Store — 2026-11-25
- [x] Added a discoverable Beat & Sound Store inside Music Studio, with genre filters for Afrobeats, Hip-hop, Amapiano, Gospel, Highlife, Dancehall, R&B and Pop.
- [x] Added preview/add controls for eight original synthesized sound loops and genre starter-pack actions that add selected layers into the current session.
- [x] Linked the Music Hub directly to the Studio sound catalogue and refreshed the PWA cache to v23.
- [x] Existing recording, import, beat sequencer, track mixing, local project save/load and WAV export paths remain in place.
- [ ] Test genre filtering, previews, starter-pack generation, track playback, project save/load and WAV export in supported browsers, including iOS Safari.
- [ ] Current catalogue sounds are synthesized in the browser; they are not recorded commercial sample files or an external online audio library. Expand with uploaded/recorded sample packs only after creator upload, rights verification, moderation, storage limits and licensing workflows are implemented.


## Adventure Creative Studio foundation — 2026-11-25
- [x] Added a standalone in-app Photo Studio with local image import, natural/beauty-style looks, brightness, contrast, saturation, rotation, flip, reset and edited-image export.
- [x] Added a direct Photo Studio entry from the Add composer and Music Studio.
- [x] Expanded the existing Shorts camera looks with Beauty Glow, Golden Beauty and Rose Beauty presets; these are lightweight colour/lighting effects, not face-tracked makeup.
- [x] Kept image editing in the browser; photos are not uploaded by the editor and no external image provider or paid AI service was added.
- [x] Refreshed the app-shell cache to v24 and included Photo Studio.
- [ ] Verify image import/edit/export and camera recording on real mobile browsers, especially iOS Safari.
- [ ] Face-aware virtual makeup, AI-powered photo edits, true AI instrumental generation and an AI feature-development workflow remain future integrations. They require model/provider selection, secure server-side integration, privacy review, licensing and explicit approval of any costs. No AI provider is currently connected.

- [x] Corrected photo rotation rendering to preserve the source image's original proportions while rotating the canvas.


### Separate installable Adventure Admin app — 2026-11-25
- [x] Added a dedicated Admin PWA manifest with its own app identity, title, start URL and owner-console icon.
- [x] Added iOS standalone metadata and clear iPhone/Android home-screen installation guidance to the owner login screen.
- [x] Added main Adventure PWA identity and Music Studio / Photo Studio shortcuts.
- [x] Updated the shared service-worker app shell to cache the owner entry page, admin manifest and admin icon; cache version v25.
- [x] Preserved the existing owner-only Supabase authentication and backend authorization; the admin manifest and hidden URL do not grant access.
- [ ] Verify installation on iOS Safari and Android Chrome, plus authenticated owner login on an installed standalone launch.


## Adventure mobile comfort and navigation pass — 2026-11-25
- [x] Increased mobile typography, page breathing room, card padding and form/control touch targets across shared member surfaces.
- [x] Improved bottom navigation height, icon sizing, label readability and safe-area spacing; More menu tiles are easier to tap.
- [x] Added wider desktop content bounds and spacing without changing routes, IDs, authentication, handlers, Supabase calls or permissions.
- [x] Refreshed the PWA app-shell cache to v26.
- [ ] Verify on real iPhone and Android screen sizes, including bottom navigation, More menu, forms, camera and media pages. CSS/source checks do not replace real-device QA.


## iPhone navigation readability refinement — 2026-11-25
- [x] Increased narrow-screen header icon touch targets, filter-chip size, bottom-navigation height, icon dimensions and label typography.
- [x] Kept this change presentation-only; routes, controls, handlers, authentication and backend behavior are unchanged.
- [x] Bumped the service-worker app-shell cache to v27 so installed clients can request the refreshed stylesheet.
- [ ] Confirm the result on the user's iPhone after the latest GitHub Pages deployment; screenshot-based CSS review is not a substitute for device verification.


## Release hardening audit — 2026-11-25
- [x] Rechecked the latest iPhone readability CSS and confirmed the mobile overrides are scoped to the narrow-screen breakpoint and presentation only.
- [x] Rechecked the PWA service worker: cache key is `adventure-preview-v27`; the app shell includes the shared theme stylesheet and the current member/owner entry pages.
- [x] Confirmed the repository documentation still keeps public registration closed and identifies legal/privacy, multi-account browser testing, real-device testing and deployment verification as release gates.
- [x] Expanded this status record with a repeatable, evidence-based release test plan.
- [ ] Deployment of the latest readability commit `fe16c9608ef44a86dd17ad8e8ec3d6c6172e756c` is not yet independently confirmed by the available GitHub status interface. Do not mark it live until a Pages/Actions run for that exact commit succeeds and the live site is checked.
- [ ] Real iPhone visual/interaction QA remains outstanding; CSS source inspection is not proof of on-device readability.
- [ ] No backend schema, RLS policy, authentication, owner permissions, payment, paid service or public registration setting was changed during this audit.


### Release verification plan

Only mark a test complete after it has been run and its result recorded. Source inspection is not a browser test.

**Deployment and build integrity**
- [ ] Confirm the GitHub Pages deployment source and production branch.
- [ ] Confirm a successful Pages/Actions deployment for the current default-branch commit.
- [ ] Confirm the deployed artifact contains the app entry page and required CSS, JavaScript, manifests and assets at expected paths.
- [ ] Open the deployed site in a fresh private browser session and check missing assets, console errors and failed network requests.
- [ ] Verify the deployed commit is at least `fe16c9608ef44a86dd17ad8e8ec3d6c6172e756c` before treating the iPhone readability refinement as live.
- [ ] Verify the current service worker activates and stale CSS is not retained.

**Responsive and accessibility QA**
- [ ] Test Home, Feed, Account, Settings, Messages, Calls, Music Studio, Photo Studio, Marketplace, News, Notifications, Support and Owner Console at narrow phone, larger phone, tablet and desktop widths.
- [ ] Confirm no unintended horizontal overflow, clipped dialogs or hidden controls.
- [ ] Confirm bottom navigation and More menu clear the iPhone safe area and remain tappable.
- [ ] Check form labels, keyboard visibility, focus indicators, text enlargement, reduced motion and contrast.
- [ ] Record device, browser, commit, tested page and pass/fail evidence for each test.

**Authorization and moderation matrix**
- [ ] Test anonymous, ordinary-member and single-owner sessions separately.
- [ ] Verify public registration remains closed until explicit owner approval.
- [ ] Verify private profiles, followers-only posts, follows, blocks and post visibility across separate accounts.
- [ ] Verify members cannot read another member's private messages, reports, appeals or owner case notes.
- [ ] Verify restrictions/suspensions prevent prohibited actions and hide content as designed.
- [ ] Verify report snapshots, owner hide/restore reasons, audit records and appeal decisions are protected by database authorization.
- [ ] Verify only the authorized owner account can perform owner operations.

**Privacy, legal and data lifecycle**
- [ ] Complete Terms and Privacy details, operator/contact information and applicable jurisdiction review.
- [ ] Define retention for profiles, posts, messages, reports, appeals, logs and backups.
- [ ] Implement and test account deletion and applicable data export/erasure workflows.
- [ ] Add policy versioning and acceptance gates before public registration.
- [ ] Verify privileged keys remain server-side and review Auth abuse/leaked-password protections.

**Media and paid integrations**
- [ ] Before enabling uploads, enforce file type, size, ownership, access, moderation, retention and deletion rules.
- [ ] Before video, estimate storage, processing, bandwidth and moderation costs.
- [ ] Before AI, push, TURN or other paid providers, document provider, privacy impact and expected cost and obtain owner approval.
- [ ] Do not add recurring costs or enable public registration without explicit owner approval.

**Release decision:** Keep registration closed and Adventure labelled as a preview until critical deployment, security, privacy, legal and core interaction gates are complete and the owner explicitly approves release.


## Phone readability pass v2 — 2026-11-25
- [x] Increased body and heading typography, paragraph/meta readability, form labels and control sizing across narrow-screen member and owner surfaces.
- [x] Increased card spacing, filter/button touch targets, bottom navigation height/icon/label sizing and safe-area clearance.
- [x] Improved narrow-screen grids and modal scrolling while preserving desktop styling.
- [x] Presentation-only CSS change; no routes, markup IDs, handlers, authentication, Supabase calls, permissions or backend schema changed.
- [x] Refreshed service-worker cache to v28 so installed clients can request the updated shared stylesheet.
- [ ] Confirm Pages deployment for the latest commit and visually verify on the owner's actual iPhone; source checks cannot guarantee device rendering.
- [ ] Run the existing release verification plan before treating Adventure as production-ready. Registration remains closed.


## 2026-11-25 — release-readiness source audit

- [x] Re-fetched the current default-branch source for the main landing page, shared theme CSS/JS, PWA manifests, service worker and all member-facing app-shell pages.
- [x] Confirmed every path listed in the current service worker app shell exists in the repository: landing page, owner dashboard, member pages, shared theme assets, manifests and both app icons.
- [x] Confirmed the current service worker cache identifier is `adventure-preview-v28` (the earlier v27 note is superseded by the current source).
- [x] Confirmed the service worker skips non-GET and cross-origin requests; navigation requests prefer the network and fall back to the cached app shell.
- [ ] This source audit does not prove that GitHub Pages has deployed the current default-branch revision or that the app has been tested on a physical iPhone/Android device.
- [ ] Keep public registration closed until the outstanding release gates above are completed and the owner explicitly approves launch.


## Adventure Studios — original game planning — 2026-11-25
- [x] Saved the original game vision, candidate portfolio, staged development process, originality research requirements, safety/child-protection guardrails, cost controls and first-session checklist in `docs/ADVENTURE_STUDIOS_GAME_PLAN.md`.
- [x] Planning only: no game code, game backend, paid service, social-app integration or public game launch was started.
- [ ] Owner decision required on first flagship, football direction, target devices/audience and any spending limit.
- [ ] Complete competitor research and validate a distinctive gameplay hook before selecting a game to prototype.


## Adventure Art House — first creative studio release (2026-11-25)
- [x] Added `art-house.html` as a mobile-friendly creative studio for drawing, erasing, adding text, choosing colours/backgrounds, saving a local gallery and exporting PNG artwork.
- [x] Added an Art House entry to the main Adventure bottom navigation.
- [x] Added Art House to the PWA app shell and bumped the cache key to `adventure-preview-v29`.
- [x] Connected the first artist discovery pathways to existing Adventure Discover, Messages, Feed and Music Studio pages; no duplicate account or messaging system was created.
- [x] Gallery data stays in the member's browser local storage; no new uploads, database tables, paid services or external AI calls were introduced.
- [ ] Verify live Pages deployment and test drawing, text, gallery save/delete, PNG export and offline shell on iPhone and desktop.
- [ ] Dedicated artist profiles/feed, secure artwork uploads, collaboration tools and artwork sales are future phases. Do not enable uploads or sales until moderation, copyright/rights, privacy, storage and payment protections are designed and tested.


## Adventure Game Center — first hub foundation (2026-11-25)
- [x] Created `game-center.html`, a mobile-first Game Center concept hub for Adventure Studios.
- [x] Showcased six original game concepts: Adventure Football, Connections, World, Kids, Creative and Action; clearly labelled their early concept status.
- [x] Added category filters and concept summaries; no external game catalogue, third-party game embeds, accounts, game backend, uploads or paid services.
- [x] Added a Games entry to the main Adventure bottom navigation.
- [x] Added the Game Center page to the PWA app shell and bumped the cache identifier to `adventure-preview-v30`.
- [x] Preserved the existing social app and database; this is a standalone static concept page.
- [ ] Verify the live Pages deployment and test the Game Center navigation, responsive layout, category filters and offline shell on iPhone and desktop.
- [ ] Decide the first flagship and complete competitor/originality research before any playable game is promised or built.
- [ ] No games are playable yet; the Game Center is an early concept showcase, not a game launch.


## Adventure Football — owner-approved direction (2026-11-26)
- [x] Owner selected Adventure Football as the first flagship game.
- [x] Owner approved a realistic professional-football simulation direction, using contemporary football games such as EA SPORTS FC 26 as a broad quality reference only; Adventure must create its own identity, code, art, teams, players and presentation.
- [x] Owner chose an initial integrated experience inside Adventure, with the architecture intended to allow a standalone Adventure Football release later.
- [x] Working target is mobile-first; exact device requirements remain to be researched.
- [x] Protection rule: isolate game code, assets, services and data from the existing social app; integrate through a narrow documented boundary. Do not expose privileged Adventure database access to the game client.
- [x] No changes to the existing social-app database, authentication, registration status or release settings are included in this approval.
- [ ] Research competitor gameplay and define Adventure's distinctive football identity.
- [ ] Compare suitable game engines and confirm whether the desired 3D quality is feasible for the initial integrated/mobile-first experience.
- [ ] Define the smallest playable prototype, including controls, match loop and acceptance tests.
- [ ] Decide initial offline/single-player versus online multiplayer scope.
- [ ] Estimate development effort, device requirements and ongoing costs; no paid tools/services are approved.
- [ ] Build and test a prototype before expanding to full realism, clubs, tournaments or online multiplayer.
- [ ] Later standalone release remains a future option, not a current deployment commitment.

**Honest progress note:** This records approved product direction only. No playable football game, 3D engine, game backend, multiplayer service or new game assets have been built or deployed yet.

## Adventure Football — first prototype scope approved (2026-11-26)
- [x] Owner accepted a 5-vs-5 3D match as the first playable milestone, with a future path toward 11-vs-11.
- [x] Initial prototype scope is offline/single-player against basic AI; online multiplayer, accounts, clubs, tournaments and chat are deferred.
- [x] First-match feature target: compact pitch, original placeholder teams, touchscreen movement, basic dribbling/passing/shooting, ball/player collisions, simple defending and goalkeeper behaviour, goals, match clock and scoreboard.
- [x] Keep the simulation isolated and modular (match state, input, movement, ball, AI, camera and UI) so later standalone release and expansion do not require rebuilding the core.
- [x] Unity is the provisional preferred engine candidate, not yet a final technical lock. Confirm developer-computer availability, target phone tier, current licensing, export/integration route and total cost before project creation.
- [ ] Confirm a suitable desktop/laptop development environment and its specifications.
- [ ] Define target phone performance tier and minimum supported devices.
- [ ] Validate Unity licensing/pricing and the planned mobile/in-platform distribution route before selecting it finally.
- [ ] Write detailed control layout, match-state flow and prototype acceptance tests.
- [ ] Build and test the offline 5-vs-5 prototype; record device, browser/build, performance and test evidence.
- [ ] Expand toward 11-vs-11, advanced realism and multiplayer only after the first prototype passes.

**Protection and spending:** No paid software, asset packs, hosting, multiplayer infrastructure, licensed content or purchases have been approved. No Adventure Social database, authentication, registration or release settings were changed for this decision. No playable game has been created yet.


## Adventure Football — first design baseline saved (2026-11-26)
- [x] Created `docs/ADVENTURE_FOOTBALL_GAME_DESIGN.md` covering the first offline 5-vs-5 match, provisional rules, player roles, mobile control/HUD concept, match flow, ball/player gameplay systems, AI and goalkeeper behaviour.
- [x] Documented isolated game-core modules and a narrow Adventure launch/return boundary; no privileged social-app credentials or database access in the game client.
- [x] Added prototype acceptance checks, mobile performance strategy, staged build phases and explicit deferred features.
- [x] Linked the design baseline from the Adventure Studios game plan.
- [ ] Confirm desktop/laptop development access and specifications before starting a Unity project.
- [ ] Confirm target phone model(s), minimum device tier and landscape usability.
- [ ] Revalidate Unity licensing, install requirements, export/integration path and cost before final engine selection.
- [ ] Implement the greybox and complete offline 5-vs-5 prototype; no playable game exists yet.

**Honest status:** The first design baseline is documented and committed. This is not “everything” required for a finished football game: coding, 3D assets, animation, device testing, QA, security, production infrastructure and launch work remain. The owner is currently using an iPhone, so desktop-engine development is blocked until suitable computer access is available. No paid tools/services or purchases were made or approved.


## Adventure Football — first browser 3D greybox experiment (2026-11-26)
- [x] Added `football-prototype.html` as a separate root-level browser experiment; no existing Adventure Social pages, navigation, service worker, database, authentication or registration settings were changed.
- [x] Source includes a primitive 3D pitch, ten placeholder players (5 per side), a ball, score and match clock, and touch UI for movement, pass, shoot, press and player switching.
- [x] Re-fetched the committed file and checked that the Three.js module import, ten-player setup, touch handlers, match clock, pass/shoot actions and both score-detection branches are present.
- [ ] Live GitHub Pages deployment could not be independently verified in this session; the web page fetch returned an internal access error. Do not claim the page is live until opened successfully.
- [ ] Actual iPhone browser/WebGL/touch test remains outstanding.
- [ ] Gameplay is only a greybox: placeholder geometry, rudimentary movement/AI and simple ball handling. No realistic player models, animation system, robust football physics, proper goalkeeper saves or complete match rules yet.
- [ ] The prototype loads Three.js from jsDelivr, so it requires an internet connection/CDN availability; it is not an offline-ready build.
- [ ] This is not the Unity game project and does not change the provisional Unity recommendation. A suitable desktop/laptop is still required for the proper Unity workflow.

**Honest progress:** A first browser-based 3D visual/control experiment has been committed. No complete playable football game has been built or deployed/verified. No external backend, paid service, purchased asset or licensed content was added.


## Adventure Football — Game Center access correction (2026-11-26)
- [x] Added a direct “Open Football Prototype” action to the Game Center flagship feature and a direct prototype link on the Adventure Football concept card.
- [x] Links target the root-level `football-prototype.html` file; no social backend, authentication, registration, service-worker or database behavior changed.
- [ ] Confirm the updated Game Center page deploys and that both links open the prototype on iPhone Safari.
- [ ] If the prototype URL still returns 404 after deployment, inspect the GitHub Pages workflow/artifact and deployment commit before changing routes or caching.

**Honest status:** The Game Center previously showed only concept/detail anchors and did not provide a direct route to the separate prototype file. The navigation gap is now fixed in source; live deployment and device access remain unverified.


## Adventure Football — blank launch investigation (2026-11-26)
- [x] Confirmed Game Center includes direct links to the root-level `football-prototype.html` file.
- [x] Identified a fragile startup path: the 3D engine was imported from one external CDN, and a failed module download or startup error could leave the full-screen loading layer covering the page with no explanation.
- [x] Added a second CDN fallback for Three.js, a visible startup failure/retry message, and a return link to Game Center.
- [x] Updated Game Center wording so it describes the honest state: an early 3D greybox experiment, not a finished playable football game.
- [ ] Confirm the latest GitHub Pages deployment and test the launch on the owner's iPhone; source commits alone do not prove live deployment or WebGL compatibility.
- [ ] After launch works, test touch movement, passing, shooting, defending and goalkeeper behaviour before calling the prototype playable.

Commits: prototype `566ef6ee200e57e1b79af38e588384807d488d95`; Game Center `f2a893ea235239a17a0cc7d19d5c8e05c981da5a`.


## Adventure Football — production direction reset (2026-11-26)

- [x] Owner reaffirmed the target: a serious, realistic football simulation for adult players, with contemporary console football games as broad quality references; not a toy-like browser game.
- [x] Added `docs/ADVENTURE_FOOTBALL_PRODUCTION_BLUEPRINT.md` covering product quality standards, staged production gates, architecture, original/licensed content rules, device testing, costs and immediate dependencies.
- [x] Classified `football-prototype.html` as a disposable browser greybox experiment only. It is not the production game, not a Unity project and not a verified playable milestone. Do not keep polishing primitive placeholder geometry as the production route.
- [x] Preserved Adventure Social isolation: no changes to its database, authentication, registration or release settings for this planning reset.
- [ ] Confirm access to a suitable Windows or Mac development computer; a real game editor cannot be replaced by iPhone/GitHub web editing.
- [ ] Confirm target phone models and Android/iOS scope.
- [ ] Recheck current engine licensing, rendering/build pipeline and total costs before final engine selection. Unity remains provisional.
- [ ] Create the isolated production project only after hardware, engine and cost gates are approved.
- [ ] No playable production build, realistic player assets, animation set or device performance tests exist yet. Do not claim otherwise.
- [ ] No paid software, assets, hosting or services are approved.



## Adventure Game Center — third-party games first (2026-11-29)

- [x] Owner chose to pause development of Adventure-made games and first introduce games created by other developers, learning from established titles before attempting original game production again.
- [x] Repositioned Game Center as an Adventure Game Lounge and added clear outbound destinations to CrazyGames and itch.io's browser-game catalogue.
- [x] Removed the misleading direct launch of the unfinished football greybox from the Game Center. Adventure Football and other original concepts remain documented as future ideas, not playable releases.
- [x] Clearly labels third-party games as externally hosted and not owned or created by Adventure.
- [ ] Current first-stage integration opens the official game portals in a new tab; games are not yet embedded inside Adventure.
- [ ] Before adding embedded partner games, review the provider's current licence/partner terms, attribution, advertising, cookies, privacy, age suitability, mobile support, content moderation and takedown process. Do not accept legal terms, register a partner account or enable monetisation without owner approval.
- [ ] Select a small set of suitable games and verify they launch reliably on iPhone and Android before expanding the catalogue.
- [ ] No changes were made to Adventure Social authentication, database, registration or release settings.



## Adventure Game Center — featured third-party titles and prototype retirement (2026-11-29)

- [x] Removed the unfinished Adventure Football greybox card and its detail anchor from the public Game Center.
- [x] Deleted the retired root-level `football-prototype.html` experiment from the repository; it is no longer an available project page.
- [x] Added official destination cards for EA SPORTS FC 26 and Grand Theft Auto VI, plus CrazyGames and itch.io browser-game catalogues.
- [x] Clearly labels commercial titles as publisher-owned external destinations, not games hosted, embedded, licensed or owned by Adventure.
- [x] Added an explicit 18+ mature-content notice for Grand Theft Auto VI and noted its console requirements; do not present it as a browser or phone game.
- [x] Kept the existing Adventure social app, authentication, database, registration and release settings unchanged.
- [ ] Test the updated Game Center on the owner's iPhone after Pages deploys; source commits alone do not prove deployment or successful external launches.
- [ ] Before any embedded partner games, verify written embedding permission/licence, attribution, ads, cookies/privacy, age ratings, mobile support, content moderation and takedown terms. Do not accept terms, register or enable monetisation without explicit owner approval.
- [ ] Curate additional titles only after checking publisher ownership, device compatibility, age suitability and whether they are genuinely playable from the intended device.


## One Adventure Feed — cross-section publishing connections (2026-11-29)

- [x] Confirmed the main Feed already combines member posts/photos/short videos with publisher-attributed News, approved music-video releases, active/approved Marketplace listings and published community events; content-type filters remain available.
- [x] Expanded the Feed's Marketplace lookup from the latest 12 to the latest 40 active listings so more approved products can appear in the unified stream.
- [x] Marketplace cards in the Feed now link to their exact listing; Marketplace cards link back to the Feed with the Marketplace filter selected and the matching listing highlighted.
- [x] Marketplace submission notice and success message now explain that listings are reviewed first and automatically appear in the main Feed after approval. No duplicate post is created and pending listings are not exposed publicly.
- [x] Added a direct Marketplace-to-main-Feed entry point.
- [ ] The current News, music-video and event integrations are read-only feed cards sourced from their approved/published records; likes/comments are not yet shared across those content types.
- [ ] Art House currently stores artwork locally on the device; it has no server-backed publish/share record yet, so it cannot automatically appear in the community Feed. Music Studio drafts and Game Lounge external destinations likewise are not community posts.
- [ ] Next architecture phase: add a single shared “Share to Adventure Feed” publishing flow for eligible content (artwork, music releases, events and future media), with author attribution, source-type labels, moderation/approval rules, privacy checks and source links. Do not duplicate media or bypass existing review gates.
- [ ] Do not change registration, authentication, database permissions, public moderation rules or release settings as part of the Feed unification without a reviewed migration and explicit owner approval.


## Posting failure investigation and platform audit (2026-12-05)

- [x] Reviewed the main Feed composer, submit button, Supabase insert path, media upload path, post RLS policies and post-media Storage policies.
- [x] Supabase logs showed repeated authenticated Feed reads but **no POST request to `/rest/v1/posts`** during the checked 24-hour window. This means the previous problem was occurring before the database insert request; it was not evidence of a rejected database insert.
- [x] Confirmed the account seen in the Feed logs is authenticated and `private.member_can_interact(...)` returns true. The `posts` INSERT policy also exists for authenticated members.
- [x] Reworked the Feed publisher to call the publishing function directly from the visible Post button click (rather than depending only on the form submit event). The button now shows progress and the actual error in the media-status line/toast.
- [x] Changed the Post button to an explicit click action and kept Enter/form submission as a secondary path.
- [x] Bumped the service-worker cache to `adventure-preview-v35` and added the auth guard plus shared home/language/TV scripts to the app shell so cached navigation does not leave protected pages blank offline.
- [x] Checked inline JavaScript syntax across all 18 root HTML pages; all parsed successfully. Checked local HTML links and duplicate IDs; no missing local HTML pages or duplicate IDs were found in that scan.
- [x] Confirmed RLS is enabled on every listed public table. Reviewed the post, profile, comment, like and post-media policies.
- [ ] End-to-end publishing still needs a real signed-in browser test. The tool environment cannot operate the owner's live iPhone session, and the live Pages deployment could not be independently fetched during this audit. Do not describe posting as confirmed fixed until a real text post and a real media post are visible in the Feed.
- [ ] The current post schema stores only one media file per post; gallery multi-select/multiple attachments are not implemented yet. Do not tell members that multi-photo posting is ready.
- [ ] The app's larger modules are not all launch-ready: Game Center links to external providers rather than embedding games; Art House artwork is local-only; News/music/event feed cards are read-only; full multi-attachment posts, production-grade video hosting, live messaging/calls, real-time notifications, and full end-to-end device tests remain separate work.
- [ ] Supabase security advisor reports leaked-password protection disabled. Enable it in Auth settings before public launch.
- [ ] Supabase performance advisor reports 18 RLS init-plan warnings and one unindexed foreign key on `studio_tracks.reviewed_by`; review and tune these before scaling. No unused indexes were removed because that would be premature for a new app.
- [ ] GitHub Pages deployment and the live iPhone UI must be verified after GitHub Pages finishes publishing the latest commit. Source-code checks alone are not deployment or device tests.

Latest posting fix commit: `d2511695597d377232a79dad776ef6c62d5830eb`.
Latest service-worker cache commit: `ee8ff70318f35328da1458cffe8cd14d778dd785`.


## Art House → Adventure Feed publishing (2026-12-05)

- [x] Added a visible **Post to Adventure** action beside Save to My Gallery and Export PNG in Art House.
- [x] The action exports the current drawing as PNG, checks the signed-in member session, creates a normal Adventure Feed post, then uploads the PNG to the existing private `adventure-post-media` bucket.
- [x] Uses the existing authenticated post INSERT policy and author-owned media Storage policy; does not make the media bucket public or bypass moderation/security controls.
- [x] Added progress, success and failure messages, plus a direct link back to the Feed after successful posting.
- [x] Verified Art House inline JavaScript syntax after the change.
- [x] Bumped app-shell cache to `adventure-preview-v36` and added Art House to the app shell.
- [ ] Must still be end-to-end tested in a live signed-in browser; code saved and syntax-checked does not prove a real PNG upload or Pages deployment.


## Marketplace product experience — 2026-12-21
- [x] Main Feed marketplace cards now display signed product photos, title, price, description, seller attribution and direct product links.
- [x] Marketplace listing detail cards show full product information, seller profile link and available seller contact options.
- [x] Added RLS-protected marketplace product likes and comments; the same listing interaction data is used in Feed and Marketplace.
- [x] Database migration saved as `supabase/migrations/20261221000000_marketplace_likes_comments.sql` and applied to the Adventure Supabase project.
- [ ] Complete live authenticated browser tests for owner, ordinary member and signed-out visitor, including image visibility, seller profile access, likes and comments.


## Navigation structure improvement — 2026-12-24
- [x] Audited existing public pages and feature routes before changing navigation.
- [x] Added a shared five-destination navigation: Home, Explore, Create, Messages and Profile.
- [x] Added a dedicated Create centre linking to the existing Feed composer, Music Studio, music release submission, Art Studio, Photo Studio and movie/video upload.
- [x] Grouped People, Marketplace, News, Music, Movies and Games as quick destinations inside Explore; Communities, Businesses and Events remain on the existing Explore page.
- [x] Added a persistent Notifications shortcut outside the five primary destinations.
- [x] Kept existing feature pages, route names, content, backend tables, authentication, RLS and moderation flows intact. Legacy navigation markup remains in page source but is replaced at runtime by the shared navigation script.
- [x] Added shared navigation assets `adventure-navigation.js` and `adventure-navigation.css`; connected the existing page set to these assets.
- [ ] Browser/mobile visual testing and click-through testing are still required for every destination and feature entry point.
- [ ] Confirm the GitHub Pages deployment for the latest navigation commits before treating the new navigation as live.
- [ ] Review Create links and Explore groupings with real signed-in and signed-out sessions; retain the existing registration-closed release gate.


## Adventure Voice — post-launch community feedback (planned)

Product decision confirmed 2026-12-24:
- Invite members to review Adventure only after they have had time to use it; never interrupt onboarding or force a review.
- Collect an optional rating, what members like, feature ideas, and problem reports.
- Keep submissions private to the member and authorised Adventure owner/review team; do not publish feedback automatically.
- Provide an anonymous option only after a secure abuse-control and privacy design is approved.
- Owner review should group recurring themes, track status and capture decisions so members' suggestions can inform the roadmap.
- Do not claim this feature is implemented yet. Before coding, inspect the existing owner support/review dashboard and support-ticket RLS; decide whether feedback needs a dedicated table or can safely extend an existing private workflow. Add a low-frequency invitation trigger based on meaningful use, with dismissal/snooze controls and no onboarding interruption.
- No database, RLS, admin dashboard or user-facing feedback UI was changed in this planning entry.

## Feed music discovery fallback — 2026-12-24
- [x] Added an approved music_releases fallback query to the top Feed music discovery row when the external adventure-music-discovery source returns fewer items or none.
- [x] Normalised approved Adventure releases into the existing horizontal music-card model and de-duplicated matching IDs / title-artist pairs.
- [x] Existing external discovery results remain first; no changes to Music Hub submission, rights review, music playback or database policies.
- [ ] Verify the live Edge Function response and real approved-release records on a signed-in and signed-out mobile session.
- Implementation commit: 20ce7906370a5f96bee92c9fd28262163a34eaf7.


## Feed media viewing and upload access — 2026-12-24
- [x] Feed photos are now clear tap targets that open in an in-app full-screen viewer; close button, backdrop tap and Escape close the viewer.
- [x] Feed videos retain inline controls/autoplay behavior and now have an explicit full-screen viewer action.
- [x] Expanded the native file picker accept hint to image/* and video/* so mobile photo libraries expose a wider range of compatible media; the existing supported MIME checks, 8 MB photo limit and 50 MB video limit remain enforced; Feed video duration is now capped at 10 minutes.
- [x] Confirmed the private adventure-post-media bucket allows JPEG/PNG/WebP/HEIC/HEIF and MP4/WebM/QuickTime up to 50 MB. The Feed client accepts videos up to 10 minutes, but the 50 MB bucket cap still applies. Confirmed Storage upload policy requires an existing owned post row and an eligible active member; no RLS or bucket policy was changed.
- [x] Fixed the database-side cause of the Feed media insert rejection: `posts_media_metadata_check` previously capped videos at 25 MB / 60 seconds and rejected QuickTime/MOV plus HEIC/HEIF images. The validated constraint now permits videos up to 50 MB / 600 seconds (MP4/WebM/QuickTime) and HEIC/HEIF images, matching the Feed client and private bucket limits. No rows or RLS policies were changed.
- [ ] Retry a real iPhone/Android gallery upload; successful insertion is verified at the constraint level, but end-to-end upload/playback still needs device testing.
- [ ] Verify full-screen photo/video playback, uploads from phone gallery, preview, publication, signed playback and visibility using two real member accounts.
- Original media-viewer implementation commit: b05d3c4671f8e014be1fc6d173a8c458f5306b52.
- Feed video duration increase commit: 88c71e1028cd55fe0b2bf8395a58cd790b6f14c3.
