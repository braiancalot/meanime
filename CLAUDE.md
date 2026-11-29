# CLAUDE.md

Site de recomendação aleatória de animes para o público brasileiro. Next.js 15, React 19,
TypeScript, Tailwind CSS v4, dados da AniList via GraphQL.

## Project Vision

Consulte `docs/IDEA.md` para entender as ideias, requisitos e direção do projeto. Esse documento deve ser consultado sempre que necessário para alinhar decisões com a visão do produto. Sempre que uma decisão na conversa alterar algo relacionado à visão do produto (escopo, funcionalidades, stack, prioridades), pergunte ao usuário se deve atualizar o `docs/IDEA.md`.

## Comandos

- `npm run dev` — servidor de desenvolvimento.
- `npm run build` — build de produção.
- `npm run lint` — verifica formatação (Prettier).
- `npm run codegen` — regenera `src/graphql/generated/` a partir das queries em
  `src/graphql/anilist/`. Rodar após alterar qualquer `.graphql`.

## Convenções

- Commits no padrão Conventional Commits (commitlint).
- Restrições externas (limites da AniList, hospedagem, LGPD) estão em
  `docs/restricoes-tecnicas.md`.
