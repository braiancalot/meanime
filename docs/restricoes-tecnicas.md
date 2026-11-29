# Restrições técnicas e decisões de arquitetura

Registro das restrições externas que condicionam a arquitetura do MeAnime e das
decisões tomadas em função delas.

## Fonte de dados — AniList

A AniList expõe uma API GraphQL pública, sem necessidade de chave, usada como fonte
primária do catálogo.

Os Termos de Uso permitem uso comercial gratuito para aplicações com receita inferior
a **US$ 150 por mês**; acima disso é exigida licença comercial. Restrições adicionais
relevantes ao projeto:

- é proibido usar a API como serviço de backup ou storage;
- é proibida a coleta em massa de dados;
- é proibido o uso em serviços concorrentes de mesma natureza (trackers e listas de
  anime).

**Decisão:** qualquer cache mantido pelo projeto deve ser pequeno e derivado — índices
de IDs, contagens, resultados recentes. Espelhar o catálogo localmente violaria a
cláusula de coleta em massa.

## Rate limiting

O limite nominal da API é de **90 requisições por minuto**. A API encontra-se em estado
degradado, com limite reduzido para **30 por minuto** enquanto durar a medida.

Custo atual de um sorteio:

| Etapa                                 | Requisições |
| ------------------------------------- | ----------- |
| Contagem total (`GetPageInfo`)        | 1           |
| Busca de candidato (até 5 tentativas) | 1 a 5       |
| **Total por sorteio**                 | **2 a 6**   |

Com 30 req/min, o teto teórico fica entre 5 e 15 sorteios por minuto para toda a
aplicação.

**Decisão:** a contagem total é estável e não precisa ser consultada a cada sorteio —
deve ser cacheada. A médio prazo, manter uma lista pré-computada de IDs válidos elimina
as tentativas repetidas e reduz o custo a uma requisição por sorteio.

## Hospedagem

O deploy é feito na Vercel, no tier gratuito (Hobby), que restringe o uso a projetos
pessoais não-comerciais e não permite anúncios. O projeto não tem fins comerciais, então
o Hobby atende.

## Renderização

**Estado atual:** a seleção do anime ocorre no servidor, através da rota
`/api/random-anime`, e a página a consome via `fetch` no cliente. Isso mantém o tráfego
com a AniList fora do navegador.

**Direção:** migrar para Server Components e criar `/anime/[slug]` com ISR. Páginas
renderizadas no servidor são indexáveis e cacheáveis, o que reduz a carga sobre a API e
viabiliza URLs permanentes para compartilhamento.

## Enriquecimento de dados

A AniList não fornece sinopses em português. Como o projeto é voltado ao público
brasileiro, o enriquecimento por fontes complementares — MyAnimeList e TMDB — é
requisito de produto, não melhoria opcional.

O principal desafio é a **reconciliação de identificadores entre catálogos**: a AniList
expõe `idMal`, o que resolve o vínculo com o MyAnimeList, mas o TMDB não compartilha
identificador com nenhuma das duas e exige correspondência por título e ano — sujeita a
ambiguidade em franquias com múltiplas temporadas e em títulos com romanizações
distintas.

**Decisão:** ausência de dado é o caso comum, não a exceção. Cada campo enriquecido
precisa de fallback explícito para a fonte primária.

**Lacuna conhecida:** nenhuma das três fontes informa a disponibilidade de dublagem ou
legenda em português. O filtro atual por links de streaming (Crunchyroll, Netflix,
Prime Video) indica apenas presença na plataforma, não o idioma do áudio.

## Privacidade

O público-alvo é brasileiro, portanto a **LGPD** se aplica. A adoção de qualquer
ferramenta de analytics ou de cookies não-essenciais exige política de privacidade
publicada e mecanismo de consentimento.

## Fontes

- [AniList — Terms of Use](https://docs.anilist.co/guide/terms-of-use)
- [AniList — Rate Limiting](https://docs.anilist.co/guide/rate-limiting)
- [Vercel — Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines)

> Os termos da AniList e da Vercel foram consultados de forma indireta e devem ser
> reconferidos nas páginas oficiais antes de qualquer decisão que dependa deles.
