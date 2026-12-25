# MeAnime

Random anime recommendation site for a Brazilian audience: one click picks an anime and
shows where to watch it on streaming.

The project's idea and vision are in [`docs/IDEA.md`](docs/IDEA.md).

## What works today

- Random anime lookup from the [AniList](https://anilist.co) catalog.
- Only anime available on Crunchyroll, Netflix or Prime Video, with direct links.
- Cover, synopsis (in English), score, genres and trailer.

Live at [meanime.teshi.com.br](https://meanime.teshi.com.br).

## Tech stack

- Next.js, React and TypeScript
- Tailwind CSS
- GraphQL with `graphql-request` and GraphQL Code Generator
- Deployed on Vercel

## Running locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`. No environment variables are required: the
`MAL_CLIENT_ID` in `.env.example` will only be needed once the MyAnimeList integration
is wired in.

Other scripts:

- `npm run codegen`: regenerate types from the GraphQL queries.
- `npm run lint`: check formatting with Prettier.

## Documentation

- [`docs/IDEA.md`](docs/IDEA.md): idea and vision.
- [`docs/streaming-data.md`](docs/streaming-data.md): where platform, dub and subtitle
  data comes from.
- [`docs/technical-constraints.md`](docs/technical-constraints.md): external
  constraints and architecture decisions.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
