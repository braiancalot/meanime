# MeAnime

Random anime recommendation site for a Brazilian audience: one click picks an anime and
shows where to watch it on streaming.

The project's idea and vision are in [`docs/IDEA.md`](docs/IDEA.md).

## What works today

- Random suggestion from a catalog of 22 anime, filtered by streaming service (Crunchyroll,
  Netflix, Prime Video) and by dubbed or subtitled.
- A page for each anime with synopsis in Portuguese, genres, trailer and direct links to
  where to watch it.

Live at [meanime.teshi.com.br](https://meanime.teshi.com.br).

## Tech stack

- Next.js, React and TypeScript
- Tailwind CSS
- Deployed on Vercel

## Running locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`. No environment variables are required.

`npm run lint` checks formatting with Prettier.

## Documentation

- [`docs/IDEA.md`](docs/IDEA.md): idea and vision.
- [`docs/streaming-data.md`](docs/streaming-data.md): where platform, dub and subtitle
  data comes from.
- [`docs/technical-constraints.md`](docs/technical-constraints.md): external
  constraints and architecture decisions.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
