# AGENTS.md

Instructions for AI agents working in this repository. `CLAUDE.md` only imports this file
(`@AGENTS.md`), so edit this one.

## Project

MeAnime is a random anime recommendation site for a Brazilian audience: one click picks an anime
and shows where to watch it on streaming. All anime data comes from the TMDB API, with no database.
Next.js 16 (App Router, in `app/` at the root), React 19, TypeScript, Tailwind CSS v4.

The site is being rebuilt from scratch. The previous version is in the git tag `before-rebuild`.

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
   cannot undo, such as publishing, say so first.
3. **Continuous, incremental refactoring.** When a file picks up a second responsibility, extract
   the component, hook or module right away.

## Running the Project

```bash
npm install
npm run dev
npm run lint          # ESLint, warnings fail too
npm run format        # Prettier
npm test              # production build, then the tests against a real server
```

Node.js 26, pinned in `package.json` (used by CI) and `.nvmrc` (used by nvm). Change both together.
The Next.js docs for the installed version are in `node_modules/next/dist/docs/`; prefer them to
what you remember.

## Testing

Vitest. Two kinds of test:

- **Routes:** every page and API route has a test in `tests/` that makes HTTP requests to the real
  server started by `tests/global-setup.ts`.
- **Logic:** fast unit tests for pure functions, with no server.

Mock only external services, such as TMDB, with named fakes. Never mock our own code. Write
the test before the code and see it fail first. Never copy the project to test it.

Test what a visitor or caller would notice, never CSS classes or implementation details. Before
committing new tests, have a subagent without this conversation's context review them: whether each
one proves what its name says, and what is missing.

`npm run lint`, `npm run format:check` and `npm test` must pass before a push. CI runs the same
three on every push to `main`, but only reports: it doesn't block.

## Conventions

### Language

Everything developer-facing is in English: docs, code, comments, logs, commits, PRs. Only the
site's UI text is in Brazilian Portuguese, including URLs (`/sortear`).

### Commits

Conventional Commits: `<type>(<scope>): <imperative present tense description>`. The scope is
optional. Git hooks lint and format the staged files and check the message.

Work directly on `main`; don't create branches. Once the user approves a plan, commit and push its
steps without asking again. This is an exception to the global rule of asking before each commit.
Every push to `main` deploys the site on Vercel.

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
- Formatting: ESLint and Prettier decide. Don't debate style beyond that.

## Gotchas

- TypeScript stays below 6.1 and ESLint on 9: `eslint-config-next` and its plugins don't support
  newer versions yet. Check their peer dependencies before upgrading.
- Never delete `.env.local` or `.scratch/`: git ignores them, so they exist only on this machine.
- `TMDB_API_KEY` stays on the server: never print it, commit it or expose it as `NEXT_PUBLIC_`.
- TMDB's terms limit caching and require credits. Read `docs/technical-constraints.md` before
  changing how its data is stored or shown.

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
