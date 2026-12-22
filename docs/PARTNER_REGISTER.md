# Adventure — External Services & Partnership Register

Last reviewed: 2026-12-22

This register is the source of truth for companies and services whose technology, content discovery, hosting, or distribution features are used by Adventure. Before outreach, re-check each integration in the live app, confirm current terms, and use only verified public partnership/contact channels. An integration does not mean the company has endorsed Adventure or agreed to a partnership.

## Implemented / present in the codebase

| Company / service | What Adventure uses | Status | Partnership follow-up |
|---|---|---|---|
| Supabase | Authentication, database, file storage, and Adventure Edge Functions for app features such as news and music discovery. | Core backend actively used. | Explore startup/community support, technical partnership, and appropriate case-study/launch promotion. |
| GitHub / GitHub Pages | Source-code repository, version control, automated checks, and website hosting/deployment. | Hosting and deployment workflow actively used. | Explore startup/community visibility and developer-story opportunities. |
| Apple / iTunes Search API / Apple Music | Music discovery results are queried from the iTunes Search API; Apple Music search links are offered for listening/discovery. | Music discovery code present; availability and current API terms must be checked. | Ask about approved use, attribution, regional coverage, and music discovery partnership options. |
| Google Analytics | Google tag is present in the main app for website analytics (measurement ID configured in code). | Tag present; verify live data collection and consent/privacy configuration before claiming analytics are active. | Not a priority partner request; review privacy/consent obligations. |
| YouTube | The music/video page supports YouTube privacy-enhanced embeds for supported video links. | Embed support present; no claim of a formal YouTube partnership. | Review YouTube API/embed terms and ask about creator/launch programmes if useful. |
| Vimeo | The music/video page supports Vimeo player embeds for supported links. | Embed support present; no claim of a formal Vimeo partnership. | Review player/embed terms and potential creator partnership options. |
| WhatsApp | Marketplace contact actions can open WhatsApp chat links (wa.me) for seller/customer communication. | Outbound link integration present; no WhatsApp Business API integration confirmed. | Explore official business tools only if they become necessary. |
| esm.sh | Browser-side delivery of the Supabase JavaScript client package. | Technical package CDN dependency present. | Record as a technical dependency; not currently a priority marketing partner. |

## Researched / proposed — not integrated or contracted

| Company / service | Potential Adventure use | Status / next step |
|---|---|---|
| JustWatch | Country-specific movie and TV discovery, release/streaming availability, and legal watch-provider links. | Researched only. No API/widget integration or partner agreement confirmed. Ask about a free widget/partner access and Ghana coverage before implementing. Commercial API pricing needs approval. |
| Watchmode | Alternative movie metadata, release dates, trailers, and streaming availability. | Researched only. Compare commercial terms and Ghana coverage before any integration. |
| TMDB | Movie posters, descriptions, genres, release dates, and cast metadata. | Researched only. Confirm commercial licensing before using in this commercial app. |
| MusicBrainz | Potential music metadata enrichment. | Documentation reference found in code; no confirmed API integration. Reassess only if needed. |

## Search / discovery services not counted as app integrations

- Google Search Console was used for Adventure website verification and sitemap/indexing work. This is website administration, not an in-app feature integration; indexing status previously showed a sitemap fetch issue.
- JustWatch, Watchmode, and TMDB must remain labelled as proposed until an actual integration is implemented and tested.

## Outreach plan — after Adventure setup is stable

1. Re-check every row against the deployed production app and remove anything no longer used.
2. Find each company's official partnership, developer-relations, or business contact route. Do not guess email addresses.
3. Prepare a tailored letter for each company describing Adventure, the exact feature used, the audience and value exchange, and the specific request (technical support, permission/licensing, promotion, referrals, or launch collaboration).
4. Ask for the company's permission before using its logo, claiming partnership, or publishing a joint announcement.
5. Keep outreach drafts, contact source, date sent, response, agreed terms, and follow-up date in this register.
6. Do not send any letter or commit to paid services without the owner's explicit approval.

## Important

- A technical integration is not an endorsement, sponsorship, or formal partnership.
- A movie metadata or streaming-availability API does not grant rights to host or stream copyrighted films.
- Adventure should only host films it owns or is licensed/authorised to distribute.
- Future paid movie access and creator monetisation remain inactive until separately designed, reviewed, and approved.
