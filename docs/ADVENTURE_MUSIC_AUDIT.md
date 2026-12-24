# Adventure Music — Existing System Audit

**Date:** 24 December 2026  
**Scope:** Read-only review of the Adventure GitHub repository and its connected Supabase project.  
**Production changes made during this audit:** None. No schema, RLS policy, bucket, storage object, user record, or live feature was changed.

## Project identity

The frontend's Supabase URL points to project `fhjhbkbyglchiiunwohy`, named **Adventure**, in `eu-west-1`. This is the correct project for this work. It is separate from the user's Mktradehome and Data2Coin Supabase projects.

## What already exists

### 1. Music Hub (`music.html`)
- Shows owner-approved music release submissions and official music video links.
- Has artist/release metadata: artist, title, release type, genre, country, date, description, artwork URL, official listening URL, and music video URL.
- The public release submission form accepts links and metadata, not an uploaded full audio file.
- New submissions are set to `pending` and require owner review.
- Approved Studio originals are also displayed with in-page audio controls and signed audio URLs.

### 2. Adventure Music Studio (`studio.html`)
- Creates/records/mixes music and exports a WAV.
- Can upload the resulting WAV to the existing private `adventure-studio-audio` bucket.
- Current upload path is scoped to the signed-in user's ID.
- The current “Post to Adventure Feed” handler then inserts a public audio post directly into `posts`.
- The page's own status message says the song is published immediately without admin approval.

### 3. Existing moderation queue (`admin.html`)
- Has a pending music release review queue for `music_releases`.
- Has a separate pending Studio track review queue for `studio_tracks`.
- Studio review can approve or reject a submitted track; approval makes it available in the public Feed.
- The review queue creates short-lived signed URLs so the owner can listen before deciding.

### 4. Existing global Feed
- The Feed already renders audio posts with an HTML audio player.
- It already creates signed URLs for approved/visible audio posts.
- This means the social Feed can be reused rather than building another playback surface from scratch.

### 5. Existing Supabase data model and storage
- `music_releases` stores release metadata and external official listening/video URLs. It has rights confirmation and pending/approved/rejected/removed states, but no audio storage path or uploaded audio file fields.
- `studio_tracks` stores an uploaded Studio audio path, MIME type, size, rights statement, submitter, and moderation state.
- `studio_tracks` has row-level security enabled. Its insert policy binds the submitter to the authenticated user, requires pending status, rights confirmation, an active member, and a user-owned storage path. Its read policy exposes approved tracks, the submitter's own tracks, and admin-visible tracks.
- The private `adventure-studio-audio` bucket already exists with a 50 MiB file-size limit. Its policies permit authenticated users to upload into their own folder, and allow reading when the file belongs to an approved Studio track, the current owner, an admin, or an eligible published Feed audio post.
- The public release table also has RLS enabled: approved releases are public; owners can see their own submissions; uploads require the signed-in submitter, pending status, rights confirmation, and an active member.
- Existing post and Storage rules also enforce Feed visibility, moderation state, suspension, and block checks for public playback.

## Current live data snapshot

At audit time:
- `music_releases`: 0 rows.
- `studio_tracks`: 0 rows.
- Audio Feed posts: 0 rows.

This is a snapshot, not a guarantee that counts will remain zero.

## Gaps and risks to resolve before a wider musician upload launch

### Critical workflow mismatch: Studio publishing bypasses the review queue
The Studio page's direct Feed publishing path uploads audio and immediately creates a public `posts` row. That bypasses the separate `studio_tracks` moderation queue and its review status. This conflicts with the agreed Adventure Music policy that independent artist uploads should be reviewed before public release.

**Required correction:** unify the creator publishing path so a creator submits one pending Studio track, the owner reviews it, and only approval publishes or enables the track in the Feed and Music Hub. Do not keep two competing publish paths.

### Artist identity and discovery
There is no dedicated artist profile/catalogue model in the inspected music tables. The existing profiles table can be linked to an artist identity, but a separate artist profile extension or equivalent is needed for verified artist pages, biography, links, and releases. This should be designed before adding duplicate identity data.

### Full release uploads
The existing `music_releases` table and form are for metadata and official external links. They do not support uploaded single/EP/album audio. The existing Studio upload path is WAV-only from the Studio session and has a 50 MiB bucket limit. A musician upload feature needs a deliberate supported-format, size/duration, artwork, and storage design. Do not raise limits or create a new bucket until costs and security are reviewed.

### Feed and Music Hub publishing
The Feed can already play approved audio, but the existing admin queue's “Approve & publish to Feed” wording and the Studio page's direct publishing behavior need to be made consistent. A single approved release should appear in the artist's page, Music Hub, and optionally the Feed without duplicating the underlying audio object.

### Missing creator/listener features
No dedicated artist pages, playlists, follows-to-artist, stream analytics, chart methodology, or monetisation/payout system were identified in the reviewed music tables and pages. These remain future phases, not launch blockers for a safe first upload-and-listen MVP.

## Recommended implementation order

1. **Fix the workflow first:** remove the immediate-public Studio bypass and route creator audio through the existing pending `studio_tracks` review workflow. Preserve owner review and existing signed-URL access.
2. **Unify Music Hub publishing:** display approved Studio tracks as first-party Adventure originals, and let artists submit metadata for a track without uploading the same audio twice.
3. **Add a direct independent upload flow:** support original audio files from a phone/computer, artwork, release metadata, rights declaration, private pending storage, and owner review.
4. **Artist pages:** link an artist page to the authenticated member profile and list approved releases.
5. **Listening features:** playlists, artist follows, likes, comments, and measured listening analytics after the core upload/review/player path is reliable.
6. **Partnership research:** separately assess official APIs, embeds, permitted outbound links, and written partnership requirements for Spotify, Audiomack, Boomplay, Apple Music, and Deezer.

## Explicitly out of scope for this audit

- No production SQL or migrations.
- No Storage bucket or RLS policy changes.
- No public upload or playback changes.
- No external partnership messages sent.
- No royalties, subscriptions, payments, or monetisation promises.
- No copying or hosting third-party copyrighted catalogue audio.

**Audit conclusion:** Adventure already has useful building blocks: secure private Studio audio storage, audio playback in the Feed, rights declarations, and owner review queues. The first engineering task is to make the Studio publish path obey the existing review workflow. After that, we can add independent musician uploads by extending the current architecture rather than rebuilding it.
