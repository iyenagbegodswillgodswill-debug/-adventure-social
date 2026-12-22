# Adventure — Working Checklist & Project Log

Last updated: 21 December 2026 (Ghana time)

This is the running record of Adventure work, decisions and remaining tasks. Status means:
- **Done in source**: implementation is present in the repository; this does not automatically mean every real-account/browser scenario has been tested.
- **Partly done**: a foundation or prototype exists, but the full requested experience is not complete.
- **Remaining**: not yet implemented or still needs verification.

## 1. Latest work — People search and connections\n\n- [x] Created a dedicated Find People page at `people.html`.\n- [x] Added member search by display name or username for discoverable profiles.
- [x] Expanded search to matching public community posts, active Marketplace listings, approved music releases and Studio tracks, and published events; private/restricted posts are excluded.
- [ ] Add dedicated public Pages search after confirming Adventure's page/community-page data model.\n- [x] Added mutual-connection suggestions by counting friends-of-friends from the signed-in member’s follows.\n- [x] Added follow/unfollow controls and links to member profiles.
- [x] Added private-account setting and database-backed follow requests for private profiles.
- [x] Added approve/reject controls for incoming requests, follower removal, and unfollow actions in the profile lists.
- [x] Added in-app notifications for new follow requests and approved follows; private-account posts are protected by database row-level security until the viewer is an approved follower.
- [ ] Test the full follow/request/approve/reject/unfollow/remove flow with two real member accounts, including blocked and suspended account restrictions.\n- [x] Added People entry to the main navigation and Explore navigation.\n- [ ] Test search, mutual suggestions and follow/unfollow using two real test accounts; confirm RLS/block restrictions and profile visibility.\n- [ ] Consider optional location/interests-based recommendations only with user consent and privacy controls.\n\n## 2. Latest work — Stories, music videos, movies and downloads

- [x] Photo Studio exports edited photos with a small Adventure logo and name at the bottom edge.
- [x] Adventure movie downloads are processed in-browser with a small Adventure logo and name along the bottom edge; exported format is WebM where supported (MP4 only when the browser supports it).
- [ ] Test watermarked photo and video downloads on Android, iPhone and desktop browsers; confirm video audio is preserved and long exports complete reliably.

## 2A. Stories, music videos and movies

- [x] Add a horizontal **Videos to watch** strip to the Stories area, sourced from community video Stories.
- [x] Add a horizontal **Music videos** strip beside the other discovery strips, sourced from approved music-video releases.
- [x] Link the Stories music-video strip to the matching Music Videos section on Movies.
- [x] Stories viewer supports photo/video Stories and attached Studio audio playback.
- [x] Movies page has a featured publisher-provided movie embed and African/worldwide publisher channel shelves.
- [x] Movies page has a dedicated Music Videos section that loads approved releases from `music_releases`.
- [x] Latest relevant script checks passed (run 50945385219).
- [x] Latest GitHub Pages deployment succeeded for commit `fffe54e6d3460aef60fd6b56cbcbe967874b655e` (run 50945383776).
- [ ] Verify the live Stories strips and Movies Music Videos section visually on desktop and mobile with real approved media records.
- [ ] Ensure Stories rows show useful real thumbnails/previews, not just generic video labels.
- [ ] **Add movies to the main Feed**: show publisher-attributed movie cards/trailers and play authorised full-movie embeds inline when the publisher permits it. This is not yet confirmed in `index.html`; Movies page embeds are separate.
- [ ] Expand the movie catalogue with rights-holder/official publisher sources and Ghana availability labels. Distinguish full films from trailers/clips and free from paid/restricted content.
- [ ] Follow up on the no-fee mutual-promotion partnership emails already sent to African Movie Channel, Openview and ScreenHits. Plex partnership contact form remains unsent.
- Guardrail: Adventure must not copy/re-upload films or music without permission. Use authorised embeds, feeds, APIs or links and respect regional restrictions.

## 3. Game Center — current inspection

- [x] Game Center page exists at `game-center.html`.
- [x] Game filtering/categories exist.
- [x] Five lightweight single-player prototypes are playable inside Adventure:
  - Adventure Connections — memory/matching pairs.
  - Adventure World — short Africa culture/geography quiz.
  - Adventure Kids — simple matching pairs.
  - Adventure Creative — repeat-the-colour sequence.
  - Adventure Action — 15-second reflex/tap challenge.
- [ ] Replace the current simple text/emoji cards with attractive game artwork, previews and clear descriptions.
- [ ] Rework the presentation so it feels welcoming to adults as well as families; don't make the whole Game Center look like a children's page.
- [ ] Give every game a proper in-app play screen, responsive controls, instructions, pause/restart and clear completion state.
- [ ] Add more substantial games to the five categories, especially Adventure Connections, World, Creative and Action. The current mini-games are prototypes, not the planned full experiences.
- [ ] Add a real playable football game. Adventure Football is currently only a Coming Soon card; no 3D football game is implemented.
- [ ] Add optional signed-in player profiles, saved progress and personal high scores with privacy/RLS controls.
- [ ] Add leaderboards only after anti-cheat rules, privacy and moderation are designed.
- [ ] Add multiplayer/friends challenges and shared play only after realtime, abuse controls and network reliability are designed.
- [ ] Keep games playable inside Adventure; avoid sending users to unrelated external sites unless a clearly labelled partner game is intentionally approved.
- [ ] Test every game on mobile and desktop, including keyboard/accessibility and low-bandwidth behaviour.

## 4. Main Feed, posts and discovery

- [x] Main Feed supports member posts and a mixed discovery stream.
- [x] Text posts, public/followers visibility, likes, comments and reposts are present in the feed implementation.
- [x] Community photo/video posts have native media playback support.
- [x] Video playback is user-controlled; off-screen videos pause rather than autoplay while scrolling.
- [x] Approved music-video releases can appear in the Feed.
- [x] Publisher-attributed News cards, Marketplace cards and published Event cards are integrated in the Feed.
- [ ] Add publisher-attributed movie cards and authorised inline movie playback to the Feed.
- [ ] Add shared likes/comments/reshare for News, music videos and other read-only discovery cards where rights and source attribution permit.
- [ ] Verify all feed media and actions with signed-in member and anonymous sessions.

## 5. Stories

- [x] Story publishing supports photos and videos.
- [x] Story composer includes caption, text styling/drawing/stickers and optional Studio music attachment.
- [x] Story viewer supports next/previous/close and video playback.
- [x] Music discovery strip, community video-story strip and approved music-video strip are present in source.
- [ ] Verify story expiry, signed media URLs, upload limits and access control end-to-end.
- [ ] Improve story video thumbnails/previews and test long/large uploads on mobile.
- [ ] Add optional story reactions/replies and viewer list only after privacy rules are agreed.

## 6. Music and Studio

- [x] Music Hub and separate Music Studio pages exist.
- [x] Approved music releases/music videos are used for discovery.
- [x] Music Studio has a creator workspace and export/share direction.
- [x] Stories can attach Studio audio.
- [ ] Finish the Studio experience: polished recording, editing, trimming, track arrangement and mobile usability.
- [ ] Ensure exported audio can be published to the Feed/Stories with reliable media storage and playback.
- [ ] Add clearer Afrobeat, Afropop, Amapiano, Highlife, Gospel, Hip-hop and other genre discovery.
- [ ] Confirm music/video rights and artist ownership before any public catalogue distribution.
- [ ] No AI singing voice; preserve the user's preference for real recording/creator tools.

## 7. Movies and content partnerships

- [x] Movies page exists with featured and publisher-channel video embeds.
- [x] Dedicated approved Music Videos shelf exists on Movies page.
- [x] No-fee mutual-promotion outreach sent to African Movie Channel, Openview and ScreenHits.
- [ ] Plex partner contact form not yet submitted.
- [ ] Receive partner responses and verify whether they permit catalogue feeds, embeds, API access or links.
- [ ] Build a source/availability-labelled catalogue that prioritises African/Nollywood films, action, drama and new releases.
- [ ] Add a main-Feed movie shelf with authorised trailers/previews/full-movie embeds.
- [ ] Do not imply every playlist item is a full film or available free in Ghana.

## 8. News

- [x] News discovery is integrated into the Feed with publisher attribution and source links.
- [x] News area supports visual media alongside article summaries where source data provides it.
- [ ] Verify the live News source/function and retry/empty states.
- [ ] Improve source diversity, country/category filtering and image/video quality.
- [ ] Add likes/comments/reshare to News items if the source/rights model supports it.

## 9. Marketplace

- [x] Marketplace page and listing workflow exist.
- [x] Product photos, detail views, seller attribution, favourites and seller contact foundation exist.
- [x] Active listings can appear in the main Feed.
- [x] Feed and Marketplace listing links are connected.
- [ ] Complete full buyer/seller testing, image upload failure handling and listing moderation.
- [ ] Add payment, escrow, delivery and buyer protection only after legal, fraud, refunds and provider costs are assessed. No payment integration should be assumed ready.

## 10. Profiles, Messages and social features

- [x] Member account/profile foundation and opt-in discovery exist.
- [x] Follow/unfollow, block/unblock and reporting foundations exist.
- [x] Messages area has text messaging and voice-note recording/playback groundwork.
- [x] Speech-to-text assist and AI writing-assist direction have been discussed/implemented in stages; no paid AI provider should be assumed active.
- [x] Audio/video call interface and WebRTC signalling foundation exist.
- [ ] Complete real two-member messaging, voice-note, call, mobile microphone and blocked-user tests.
- [ ] Verify TURN/network support for calls; current STUN-only setup may not work on every network.
- [ ] Complete in-app/push notification delivery after privacy, consent and cost review.
- [ ] Complete profile photo/avatar and AI profile-picture options with secure storage and user control.
- [ ] Add profile progress, friends/followers/following and media sections consistently.

## 11. Admin, safety, policies and launch readiness

- [x] Private owner Admin/Control Centre and owner-only access foundation exist.
- [x] Reports & Safety, member controls, audit history, appeals and announcements manager exist.
- [x] Community rules and draft Terms/Privacy policy management exist.
- [x] Public registration remains closed.
- [ ] Complete final legal Terms, Privacy, data retention and account deletion process.
- [ ] Add policy-version acceptance before opening registration.
- [ ] Finish Supabase private-schema grants/helper review and leaked-password protection.
- [ ] Complete owner, ordinary-member, two-member and anonymous end-to-end browser tests.
- [ ] Complete moderation, account restriction/appeal, privacy and media-storage tests.
- [ ] Keep verification/identity-document collection disabled until consent, retention, deletion and privacy controls are approved.
- [ ] Do not activate paid services, paid AI or recurring costs without explicit approval.

## 12. Other agreed product direction

- [x] Adventure is intended to be free initially, with a possible paid model later as it grows.
- [x] Public brand is Adventure; it is separate from Mktradehome and Data2Coin.
- [ ] Continue Africa-first language, culture and country discovery.
- [ ] Add multilingual interface/language selection after translation quality and privacy/cost review.
- [ ] Add TV-friendly experience and improve install/PWA experience.
- [ ] Keep owner controls private and ensure user-facing features do not expose internal admin tools.

## Working rule

Keep this checklist updated whenever a feature is changed. Mark an item **Done** only after its source implementation is checked; mark it **Verified live** only after deployment and real browser behaviour are confirmed. Keep unfinished parts visible rather than quietly treating prototypes as completed features.


## Platform-wide Adventure branding

- [x] Added a shared media watermark overlay to pages using the Adventure theme script. Eligible photos, uploaded videos, canvas previews and supported YouTube/Vimeo player frames show a small gold Adventure logo and name while visible on screen.
- [x] Enabled the shared branding script on the separate Worldwide Music discovery page.
- [ ] Audit remaining standalone pages and any embedded media surfaces that do not load the shared theme script.
- [ ] Verify overlays do not cover playback controls, avatars, or important image content on desktop and mobile.
- [ ] Extend actual file-export/download watermarking to every supported Adventure-owned download flow; third-party embedded streams remain subject to publisher restrictions.
