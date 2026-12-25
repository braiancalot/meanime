# Technical constraints and architecture decisions

A record of the external constraints that shape MeAnime's architecture and the
decisions made because of them.

## Data source: AniList

AniList exposes a public GraphQL API, with no key required, used as the primary
catalog source.

The Terms of Use allow free commercial use for applications earning less than
**US$150 per month**; above that, a commercial license is required. Other
restrictions relevant to the project:

- using the API as a backup or storage service is prohibited;
- mass data collection is prohibited;
- use in competing services of the same kind (anime trackers and lists) is
  prohibited.

**Decision:** any cache kept by the project must be small and derived: ID indexes,
counts, recent results. Mirroring the catalog locally would violate the mass
collection clause.

## Rate limiting

The API's nominal limit is **90 requests per minute**. The API is currently in a
degraded state, with the limit reduced to **30 per minute** while the measure lasts.

Current cost of one random lookup:

| Step                               | Requests   |
| ---------------------------------- | ---------- |
| Total count (`GetPageInfo`)        | 1          |
| Candidate fetch (up to 5 attempts) | 1 to 5     |
| **Total per lookup**               | **2 to 6** |

At 30 req/min, the theoretical ceiling is 5 to 15 lookups per minute for the whole
application.

**Decision:** the total count is stable and doesn't need to be queried on every
lookup, so it should be cached. In the medium term, keeping a precomputed list of valid
IDs removes the retries and brings the cost down to one request per lookup.

## Hosting

The site is deployed on Vercel's free tier (Hobby), which restricts usage to personal,
non-commercial projects and doesn't allow ads. Hobby is enough only while the site has no
ads.

## Ads

Showing ads (Google AdSense) is being considered. It would bring these constraints:

- **Hosting:** the site has to leave Vercel Hobby first. Netlify Free is a candidate, not
  yet tested.
- **Approval:** AdSense tends to reject a randomizer with no original text, so anime pages
  need reviewed, original content.
- **Payout:** AdSense only pays out from US$100.
- **Synopses:** using TMDB on a site with ads requires a commercial agreement. Synopses are
  therefore written for the site instead of taken from TMDB.

## Rendering

**Current state:** the anime is selected on the server, through the
`/api/random-anime` route, and the page consumes it via `fetch` on the client. This
keeps AniList traffic out of the browser.

**Direction:** move to Server Components and create `/anime/[slug]` with ISR.
Server-rendered pages are indexable and cacheable, which reduces load on the API and
enables permanent URLs for sharing.

## Data enrichment

AniList doesn't provide synopses in Portuguese. Since the project targets a Brazilian
audience, enrichment from complementary sources (MyAnimeList and TMDB) is a product
requirement, not an optional improvement.

The main challenge is **reconciling identifiers across catalogs**: AniList exposes
`idMal`, which solves the link to MyAnimeList, but TMDB shares no identifier with
either and requires matching by title and year, which is prone to ambiguity in franchises with
multiple seasons and in titles with different romanizations.

**Decision:** missing data is the common case, not the exception. Every enriched field
needs an explicit fallback to the primary source.

None of the three sources report whether a Portuguese dub or subtitle is available. That
data comes from elsewhere: see [`streaming-data.md`](streaming-data.md).

## Privacy

The target audience is Brazilian, so **LGPD** (Brazil's data protection law) applies.
Adopting any analytics tool or non-essential cookies requires a published privacy
policy and a consent mechanism.

## Sources

- [AniList: Terms of Use](https://docs.anilist.co/guide/terms-of-use)
- [AniList: Rate Limiting](https://docs.anilist.co/guide/rate-limiting)
- [Vercel: Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines)

> The AniList and Vercel terms were consulted indirectly and should be rechecked on
> the official pages before any decision that depends on them.
