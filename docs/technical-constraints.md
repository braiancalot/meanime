# Technical constraints and architecture decisions

A record of the external constraints that shape MeAnime's architecture and the
decisions made because of them.

## TMDB

TMDB is the only source of anime data: synopses in Portuguese, images, trailers and where to watch
in Brazil (supplied by JustWatch). In December 2026 it had 2,195 anime on Brazilian streaming
services with a Portuguese synopsis and images.

- **Credits:** the site must show the TMDB logo, the notice "This product uses the TMDB API but is
  not endorsed or certified by TMDB.", and credit JustWatch for the streaming data.
- **Cache:** responses can be kept for 6 months at most.
- **Requests:** about 40 per second, with no monthly quota. Respect status 429.
- **Links:** it gives a TMDB page per anime, not direct links to the streaming services.

Rejected: AniList, which forbids mass collection and doesn't reflect availability in Brazil, and
the Streaming Availability API, whose quota of 1,000 requests per month required a script and a
stored catalog. Dub information was dropped with them: no source was reliable enough without
checking each anime by hand.

## Hosting

The site is deployed on Vercel's free tier (Hobby), which restricts usage to personal,
non-commercial projects and doesn't allow ads.

The site has no ads, by decision: they would require a commercial license from TMDB and leaving
Vercel Hobby.

## Privacy

The target audience is Brazilian, so **LGPD** (Brazil's data protection law) applies.
Adopting any analytics tool or non-essential cookies requires a published privacy
policy and a consent mechanism.

## Sources

- [TMDB: API Terms of Use](https://www.themoviedb.org/api-terms-of-use)
- [TMDB: Rate Limiting](https://developer.themoviedb.org/docs/rate-limiting)
- [Vercel: Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines)

> The Vercel terms were consulted indirectly and should be rechecked on
> the official pages before any decision that depends on them.
