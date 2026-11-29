# MeAnime — Idea and vision

The project's guiding document: the problem, the proposal, what's planned and the
open questions. It's not a technical specification — external constraints and
architecture decisions live in [`technical-constraints.md`](technical-constraints.md).

## Problem

Anime recommendation tools are mostly available only in English, and rarely say where
an anime can be watched in Brazil.

## Proposal

**MeAnime** is a Portuguese-language alternative: quickly suggest an anime to watch and
show right away where to find it on streaming — in other words, an anime to cheer you
up (_te animar_ in Portuguese, hence the name).

## Pillars

- **User experience:** an intuitive interface, with smooth transitions and
  microinteractions that make browsing pleasant, from the first click to picking an
  anime.
- **Design (UI/UX):** built from scratch as a hands-on UI/UX study. A minimal,
  functional visual identity, dark theme and a clear information hierarchy to make
  reading and deciding easier.

## Data sources

- **AniList:** primary catalog source.
- **MyAnimeList:** scores (linked through AniList's `idMal`).
- **TMDB:** PT-BR synopsis (linked by title and year).

## Planned features

- One-click random anime recommendations.
- Details page with synopsis, trailer, score and genres.
- Direct links to streaming platforms (Where to Watch).
- Permanent URLs for sharing (`/anime/[slug]`).
- Grouping seasons and movies of the same franchise.
- Filtering suggestions by dub and streaming service.
- Sharing recommendations with previews optimized for social networks.

## Roadmap

### Foundation

- [x] Core integration with the **AniList** API.
- [x] Logic to fetch and display a random anime.
- [ ] Data enrichment with **MyAnimeList** and **TMDB** (scores, PT-BR synopsis).
      MyAnimeList client created, not yet wired into the lookup.
- [ ] Dynamic pages (`/anime/[slug]`) with optimized rendering (ISR).
- [ ] Technical SEO (sitemap, metadata, Schema.org).

### v1.0

- [ ] Final UI/UX design implementation.
- [ ] Static pages (About, Feedback, Terms).
- [ ] Engagement features (sharing, filters).
- [ ] Logic to group seasons of the same anime.

### Future

- [ ] Mark as watched to improve recommendations.
- [ ] Watchlist and history.
- [ ] Anime search.
- [ ] Advanced filters (year, studio, score).

## Open questions

- **PT-BR dub and subtitles:** none of the current sources report whether a Portuguese
  dub or subtitle exists. The streaming link filter only indicates presence on the
  platform. Where would this data come from?
- **MyAnimeList score:** AniList already provides `averageScore`. Is the MAL score worth
  an extra API, an extra key and an extra request per lookup?
