# MeAnime

Site de recomendação aleatória de animes para o público brasileiro: um clique sorteia um
anime e mostra onde assistir no streaming.

A ideia, a visão e o roadmap do projeto estão em [`docs/IDEA.md`](docs/IDEA.md).

## O que funciona hoje

- Sorteio de um anime aleatório a partir do catálogo da [AniList](https://anilist.co).
- Apenas animes disponíveis em Crunchyroll, Netflix ou Prime Video, com links diretos.
- Capa, sinopse (em inglês), nota, gêneros e trailer.

No ar em [meanime.teshi.com.br](https://meanime.teshi.com.br).

## Tecnologias

- Next.js, React e TypeScript
- Tailwind CSS
- GraphQL com `graphql-request` e GraphQL Code Generator
- Deploy na Vercel

## Como rodar

```bash
npm install
npm run dev
```

O app roda em `http://localhost:3000`. Não é preciso configurar variáveis de ambiente:
o `MAL_CLIENT_ID` do `.env.example` só será necessário quando a integração com o
MyAnimeList for ligada.

Outros scripts:

- `npm run codegen` — regenera os tipos a partir das queries GraphQL.
- `npm run lint` — verifica a formatação com Prettier.

## Documentação

- [`docs/IDEA.md`](docs/IDEA.md) — ideia, visão e roadmap.
- [`docs/restricoes-tecnicas.md`](docs/restricoes-tecnicas.md) — restrições externas e
  decisões de arquitetura.

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais
detalhes.
