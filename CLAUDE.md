# CLAUDE.md

Random anime recommendation site for a Brazilian audience. Next.js 15, React 19,
TypeScript, Tailwind CSS v4, AniList data via GraphQL.

## Project Vision

See `docs/IDEA.md` for the project's ideas, requirements and direction. Consult it whenever needed to align decisions with the product vision. Whenever a decision in the conversation changes something related to the product vision (scope, features, stack, priorities), ask the user whether `docs/IDEA.md` should be updated.

## Commands

- `npm run dev` — development server.
- `npm run build` — production build.
- `npm run lint` — check formatting (Prettier).
- `npm run codegen` — regenerate `src/graphql/generated/` from the queries in
  `src/graphql/anilist/`. Run it after changing any `.graphql` file.

## Conventions

- Commits follow Conventional Commits (commitlint).
- External constraints (AniList limits, hosting, LGPD) are documented in
  `docs/technical-constraints.md`.
