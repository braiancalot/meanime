# MeAnime — Ideia e visão

Documento guia do projeto: o problema, a proposta, o que se planeja construir e as
perguntas em aberto. Não é uma especificação técnica — as restrições externas e
decisões de arquitetura estão em [`restricoes-tecnicas.md`](restricoes-tecnicas.md).

## Problema

As ferramentas de recomendação de animes estão disponíveis, em sua maioria, apenas em
inglês, e raramente dizem onde o anime pode ser assistido no Brasil.

## Proposta

O **MeAnime** é uma alternativa em português: sugerir de forma rápida um anime para
assistir e já mostrar onde encontrá-lo no streaming — ou, em outras palavras, um anime
para te _animar_ (daí o nome).

## Pilares

- **Experiência de uso:** interface intuitiva, com transições fluidas e microinterações
  que tornam a navegação agradável, do clique inicial até a escolha do anime.
- **Design (UI/UX):** concebido do zero como estudo prático de UI/UX. Identidade visual
  minimalista e funcional, tema escuro e hierarquia de informações clara para facilitar a
  leitura e a decisão.

## Fontes de dados

- **AniList:** fonte primária do catálogo.
- **MyAnimeList:** notas (vinculado pelo `idMal` da AniList).
- **TMDB:** sinopse em PT-BR (vinculado por título e ano).

## Funcionalidades planejadas

- Recomendações aleatórias de animes com um clique.
- Página de detalhes com sinopse, trailer, nota e gêneros.
- Links diretos para plataformas de streaming (Onde Assistir).
- URLs permanentes para compartilhamento (`/anime/[slug]`).
- Agrupamento de temporadas e filmes de uma mesma franquia.
- Filtro de sugestões por dublagem e serviço de streaming.
- Compartilhamento de recomendações com preview otimizado para redes sociais.

## Roadmap

### Fundação

- [x] Integração principal com a API da **AniList**.
- [x] Lógica para busca e exibição de anime aleatório.
- [ ] Enriquecimento de dados com **MyAnimeList** e **TMDB** (notas, sinopse PT-BR).
      Cliente do MyAnimeList criado, ainda não ligado ao sorteio.
- [ ] Criação de páginas dinâmicas (`/anime/[slug]`) com renderização otimizada (ISR).
- [ ] Implementação de SEO técnico (sitemap, metadados, Schema.org).

### v1.0

- [ ] Implementação do design final da interface (UI/UX).
- [ ] Criação das páginas estáticas (Sobre, Feedback, Termos).
- [ ] Implementação de features de engajamento (compartilhamento, filtros).
- [ ] Lógica para agrupar temporadas de um mesmo anime.

### Futuro

- [ ] Marcar como já assistido para otimizar recomendações.
- [ ] Watchlist e histórico.
- [ ] Pesquisar anime.
- [ ] Filtros avançados (ano, estúdio, avaliação).

## Perguntas em aberto

- **Dublagem e legenda em PT-BR:** nenhuma das fontes atuais informa se há dublagem ou
  legenda em português. O filtro por links de streaming indica apenas presença na
  plataforma. De onde viria esse dado?
- **Nota do MyAnimeList:** a AniList já fornece `averageScore`. A nota do MAL compensa
  uma API, uma chave e uma requisição a mais por sorteio?
