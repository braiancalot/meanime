# MeAnime

Random anime recommendation site for a Brazilian audience: one click picks an anime and
shows where to watch it on streaming.

The project's idea and vision are in [`docs/IDEA.md`](docs/IDEA.md).

## Status

The site is being rebuilt from scratch, so for now it has only a placeholder home page. The
previous version is in the git tag `before-rebuild`.

Live at [meanime.teshi.com.br](https://meanime.teshi.com.br).

## Tech stack

- Next.js, React and TypeScript
- Tailwind CSS
- Deployed on Vercel

## Running locally

Requires Node.js 26.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`. Anime data comes from [TMDB](https://www.themoviedb.org),
which needs a free API key in `.env.local`:

```bash
TMDB_API_KEY=your_v3_key
```

The placeholder home page works without it.

- `npm test`: build the app and run the tests against it.
- `npm run lint`: check the code with ESLint.
- `npm run format`: format the files with Prettier.

## Documentation

- [`docs/IDEA.md`](docs/IDEA.md): idea and vision.
- [`docs/technical-constraints.md`](docs/technical-constraints.md): external
  constraints and architecture decisions.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
