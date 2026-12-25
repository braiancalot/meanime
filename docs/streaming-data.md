# Streaming data: platform, dub and subtitles

How MeAnime decides what to show under "Onde assistir" for each platform. The
paths below refer to the previous version, in the git tag `before-rebuild`: the result lives in
`src/data/animes.json` and the labels come from `getLanguageLabel` in `src/lib/animes.ts`.

## Sources

- **Streaming Availability API** (movieofthenight.com): availability in Brazil, audio and subtitle
  languages, per platform.
- **MyDubList** (CC BY 4.0, keyed by MyAnimeList ID): whether a Portuguese dub exists at all, not
  where.
- **Rejected: AniList streaming links.** They don't reflect availability in Brazil.

Both sources in use require credit on the site.

## Rule

Applied per platform, in this order:

| Case                                       | `dub`     | Label                                                 |
| ------------------------------------------ | --------- | ----------------------------------------------------- |
| A manual check exists                      | as found  | it overrides the API                                  |
| API confirms Portuguese audio              | `yes`     | "Dublado e legendado", or "Dublado" without subtitles |
| API sees no dub, MyDubList says one exists | `unknown` | platform name only, no language                       |
| Neither sees a dub                         | `no`      | "Legendado", if the API shows Portuguese subtitles    |

The "Dublado" filter only draws confirmed dubs (`yes`).

**Why `unknown` exists:** across 10 cases checked by hand, the API was right whenever it reported a
dub and wrong 3 times when it reported none. A "no" from the API is therefore not enough to claim
there is no dub. The sample is small and was picked for being doubtful. Subtitles were not checked.

## Cases checked by hand

Portuguese audio, checked in the streaming apps in December 2026. Data must match this table.

| Anime                            | Platform    | Dub | API was wrong |
| -------------------------------- | ----------- | --- | ------------- |
| SPY x FAMILY                     | Netflix     | yes | yes           |
| Haikyu!!                         | Netflix     | yes | yes           |
| Hunter x Hunter                  | Netflix     | yes |               |
| Fullmetal Alchemist: Brotherhood | Netflix     | no  |               |
| Chainsaw Man                     | Crunchyroll | yes |               |
| Tokyo Ghoul                      | Crunchyroll | yes |               |
| Naruto Shippuden                 | Crunchyroll | yes | yes           |
| Vinland Saga                     | Prime Video | no  |               |

Attack on Titan is on Prime Video only through the Crunchyroll channel, dubbed, so it is listed
under Crunchyroll (see below). Steins;Gate on Crunchyroll was checked without a conclusive result.

## Reading the API

```
GET https://api.movieofthenight.com/v4/shows/{imdbId}?country=br&series_granularity=episode
X-API-Key: $STREAMING_API_KEY   (in .env.local)
```

- Use `series_granularity=episode`. The `show` summary is misleading about languages.
- Crunchyroll sold as a channel inside Prime Video or Apple comes as `addon`. Merge it into
  Crunchyroll, and don't list Prime Video when the anime is only there through a channel.
- The free quota is 1,000 requests per month, one per anime. Cache every response and cap the
  calls per run.
- `animes.json` stores neither IMDb nor MyAnimeList IDs, so a re-read has to resolve them again.
