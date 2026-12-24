# Adventure Music — Product Plan

**Status:** Approved product direction; implementation is staged.  
**Owner decision:** Build Adventure Music as a first-party music community and creator platform, while pursuing optional partnerships with established streaming services.  
**Core promise:** Discover. Create. Upload. Share.

## Existing foundation reviewed

The current repository already contains:
- `music.html`: Music Hub, approved release and music-video listings, and a release-submission form.
- `studio.html`: Adventure Music Studio for creating/recording tracks and submitting Studio originals for review.
- `music-discover.html`: worldwide release discovery, saved releases, genre browsing, and limited previews/official listening destinations.
- Existing Supabase-backed `music_releases` and Studio audio workflows. These must be inspected and reused; do not create duplicate tables or storage buckets without proving they are needed.

The current public release flow is not yet a full independent-artist audio hosting and streaming service. External commercial releases should continue linking to official listening destinations unless Adventure has the rights and technical permission to host the audio.

## Product direction

### A. Independent artist uploads (first-party foundation)

Artists should eventually be able to:
- Create or claim an artist profile linked to their member account.
- Upload original single, EP, and album audio from a phone or computer.
- Add title, artwork, genre, country, release date, credits, and optional lyrics.
- Preview their upload before submission.
- Submit releases for moderation and rights review.
- See draft, pending, approved, rejected, and takedown states.
- Publish approved tracks to their artist profile, Adventure Music, and the main Adventure Feed.
- Share a track link and receive likes, comments, follows, and listening analytics.

### B. Listening and discovery

- Build a mobile-friendly in-app audio player for approved Adventure-hosted originals.
- Add artist pages, track pages, playlists, search, genre/country discovery, and charts when reliable data exists.
- Keep playback accessible and bandwidth-conscious, with clear loading/error states.
- Do not count a play as a stream until a documented, abuse-resistant listening rule is implemented.
- Do not promise artist earnings or royalties until funding, accounting, rights, and payout arrangements are approved and operational.

### C. Music Studio connection

- Keep the existing Music Studio.
- Allow a creator to submit a Studio track as a release without re-uploading or duplicating the audio object.
- Preserve the existing owner review workflow and private storage controls.
- Provide a clear “Publish to Adventure Music” path after approval.

### D. External streaming partnerships

Explore official partnerships or permitted integrations with Spotify, Audiomack, Boomplay, Apple Music, Deezer, and other relevant services.
- Use approved APIs, embeds, attribution, or official outbound links only.
- Do not scrape catalogues, bypass subscriptions, proxy protected streams, or copy commercial audio.
- Do not suggest a partnership exists until a written agreement or documented integration approval is obtained.
- Treat each provider's API, territory, playback, branding, and commercial terms separately.

## Safety, rights, and trust gates

Before public independent uploads launch:
- Require uploaders to confirm they own or are authorised to distribute the recording and artwork.
- Publish clear copyright, takedown, repeat-infringer, and appeal procedures.
- Provide reporting for unauthorised content and impersonation.
- Keep moderation states enforced server-side; pending/rejected content must not be publicly playable.
- Keep storage private where appropriate and serve approved audio through short-lived signed URLs or another reviewed delivery design.
- Enforce file type, size, duration, and rate limits; never trust browser-provided MIME types alone.
- Use RLS and Storage policies that bind upload paths to the authenticated owner.
- Never expose Supabase service-role credentials in browser code.
- Do not use copyrighted commercial songs as sample/demo uploads without permission.

## Delivery phases

1. **Audit and design:** inspect existing music tables, migrations, RLS, Storage buckets/policies, Studio submission flow, admin review flow, Feed publishing, and mobile upload constraints. Record the exact reusable components and gaps.
2. **Artist upload MVP:** implement artist identity/profile linkage and secure audio/artwork upload using the existing review model where possible. Draft and pending releases remain private.
3. **Approval and publishing:** connect admin review to approved release visibility, artist profile, Music Hub, and a single share-to-Feed action without duplicating media.
4. **Listening experience:** implement reliable in-app playback for approved Adventure-owned/licensed audio, with basic play analytics and playlists.
5. **Partnership outreach:** prepare separate partnership requests and technical integration assessments for each provider. No outreach or acceptance of terms is implied by this plan.
6. **Monetisation later:** only after rights, actual costs, reliable stream measurement, fraud controls, accounting, and Ghana/mobile-money payout feasibility are documented and explicitly approved.

## First implementation milestone — audit complete

Phase 1 read-only audit is complete and recorded in `docs/ADVENTURE_MUSIC_AUDIT.md`. No production schema, Storage, RLS, authentication, moderation, or release settings were changed.

**Next implementation milestone:** fix the Studio's direct-to-public Feed publishing path so independent audio submissions enter the existing `studio_tracks` pending review queue first. Then unify approved Studio tracks with Music Hub release metadata and add the direct upload flow. Preserve the existing Adventure social platform and Music Studio. No external partnership, payment, royalty, or paid service is authorised by this plan.
