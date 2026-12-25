# AGENTS.md

Instructions for AI agents working in this repository. `CLAUDE.md` only imports this file
(`@AGENTS.md`), so edit this one.

## Project

MeAnime is a random anime recommendation site for a Brazilian audience: one click picks an anime
and shows where to watch it on streaming, and whether it is dubbed or subtitled in Portuguese.
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4.

The redesigned pages read a static catalog, `src/data/animes.json`. The AniList GraphQL and
MyAnimeList code (`/api/random-anime`, `animeService`, `src/lib/api/`) predates the redesign and
no page uses it.

## Project Vision

See `docs/IDEA.md` for the project's idea and direction. Consult it whenever needed
to align decisions with the product vision. It belongs to the user: never rewrite it on your own.
Whenever a decision in the conversation changes something related to the product vision (scope,
features, priorities), ask the user whether it should be updated.

## Working Methodology

1. **Figma first.** Every visual change starts in Figma, as a new version of the page, leaving the
   originals untouched. Only after the user validates it does it go to code, and the code
   implements exactly what was validated.
2. **Verification the user owns.** Before implementing a behavior change, list the cases with
   their expected results and wait for the user's OK. When a change touches something a rollback
   cannot undo (API quota, publishing, ads), say so first.
3. **Continuous, incremental refactoring.** When a file picks up a second responsibility, extract
   the component, hook or module right away.

## Running the Project

```bash
npm install
npm run dev
npm run codegen     # after changing any .graphql file in src/graphql/anilist/
```

The site needs no environment variables. `README.md` covers the rest.

## Verification

There is no test suite. Before calling a change done, run:

```bash
npx tsc --noEmit
npm run lint        # Prettier only, there is no ESLint
npm run build
```

## Conventions

### Language

Everything developer-facing is in English: docs, code, comments, logs, commits, PRs. Only the
site's UI text is in Brazilian Portuguese, including URL parameters (`?versao=dublado`).

### Commits

Conventional Commits: `<type>(<scope>): <imperative present tense description>`. The scope is
optional. commitlint is configured but no git hook runs it, so check the format yourself.

Work directly on `main`; don't create branches. Pushing `main` may deploy the site, so ask before
pushing.

### Code Style

- Logic functions: around 20 lines. Components: around 150 lines per file, split earlier when a
  part stands on its own.
- One thing per function, one responsibility per module.
- Names: specific and spelled out. Avoid `data`, `handler`, `Manager`.
- Types: explicit. No `any`.
- No duplication, but only what the current task needs: no abstractions, flags or error handling
  for hypothetical futures.
- Early returns over nested ifs. Max two levels of indentation.
- Exception messages include the offending value and the expected shape.
- Formatting: Prettier with default settings. Don't debate style beyond that.

## Gotchas

- `npm run lint` already fails on two generated files, `schemas/anilist.schema.json` and
  `src/graphql/generated/anilist.ts`. Only other files are your problem.
- No script in the repo generates `src/data/animes.json`, and it holds manual corrections the
  streaming API gets wrong. Read `docs/streaming-data.md` before touching `platforms`.
- The streaming API has a small monthly quota. Never re-read the catalog without a reason, always
  cache responses and cap the calls per run.

## Knowledge (`docs/` and `.scratch/`)

`docs/` is versioned and durable. `docs/README.md` indexes every file in one line each; read it
before a non-trivial task and update it when adding a file. One topic per file, kebab-case.

A doc earns its place only if it changes what someone does next time: a decision with the rejected
options, a measured result, reference data a result must match, or a runbook. A doc the code has
outgrown is updated or deleted, never left to rot.

Status, pending items, session notes and plans go in `.scratch/<topic>/`, which git ignores. Split
notes into **Decided**, **Discovered** and **Open**; a recommendation of yours is not Decided until
the user agrees. Check `.scratch/` for work in progress when starting a session. Promoting
something to `docs/` needs the user's approval.

Project knowledge lives in these two places, not in the agent's private memory.

## Living Document

When we hit a recurring obstacle or settle on a new pattern, write it down here. This file is a
fixed budget, since every line loads on every task:

- **Keep** what causes a costly mistake the agent would not discover in time on its own.
- **Point** to detail that already has a home instead of copying it.
- **Leave out** project state and history: they belong in `.scratch/` or git.
- **One source** for each fact; everywhere else points to it.
