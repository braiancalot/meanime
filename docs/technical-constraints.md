# Technical constraints and architecture decisions

A record of the external constraints that shape MeAnime's architecture and the
decisions made because of them.

## AniList

AniList is planned as the source for a much larger list of anime. Its Terms of Use allow
free commercial use for applications earning less than **US$150 per month**; above that, a
commercial license is required. They also prohibit:

- using the API as a backup or storage service;
- mass data collection;
- use in competing services of the same kind (anime trackers and lists).

Mirroring AniList's whole catalog would violate the mass collection clause, so how to build
a large list is still open. Requests are limited to **90 per minute**, reduced to 30 while
the API is degraded. The first version of the site made 2 to 6 requests per click, which
capped the whole site at 5 to 15 suggestions per minute.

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
