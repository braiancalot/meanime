import { expect, inject, test } from "vitest";

import { readAttribute } from "./html";

const baseUrl = inject("baseUrl");

async function openPage(path: string): Promise<string> {
  const response = await fetch(`${baseUrl}${path}`);
  expect(response.status).toBe(200);
  return response.text();
}

function listNewTabLinks(html: string) {
  return [...html.matchAll(/(<a\s[^>]*>)(.*?)<\/a>/gs)]
    .filter(([, tag]) => readAttribute(tag, "target") === "_blank")
    .map(([, tag, content]) => ({
      href: readAttribute(tag, "href"),
      text: content.replace(/<[^>]*>/g, ""),
    }));
}

function findParentLink(html: string) {
  const link = html.match(/Faz parte de.*?(<a\s[^>]*>)(.*?)<\/a>/s);
  return link && { href: readAttribute(link[1], "href"), text: link[2] };
}

function listPlayers(html: string) {
  return [...html.matchAll(/<iframe\s[^>]*>/g)].map(([tag]) =>
    readAttribute(tag, "src"),
  );
}

test.each([
  { path: "/serie/1", destination: "/serie/1-serie-completa" },
  { path: "/serie/1-nome-errado", destination: "/serie/1-serie-completa" },
  { path: "/serie/6-nome-errado", destination: "/serie/6" },
  {
    path: "/serie/1?streaming=crunchyroll",
    destination: "/serie/1-serie-completa?streaming=crunchyroll",
  },
])("$path redirects for good to $destination", async (address) => {
  const response = await fetch(`${baseUrl}${address.path}`, {
    redirect: "manual",
  });

  expect(response.status).toBe(308);
  expect(response.headers.get("location")).toBe(address.destination);
});

test("opens an anime named only in Japanese by its id alone", async () => {
  const response = await fetch(`${baseUrl}/serie/6`, { redirect: "manual" });

  expect(response.status).toBe(200);
  expect(await response.text()).toMatch(/<h1[^>]*>番組<\/h1>/);
});

test("shows the title, facts and synopsis of a series", async () => {
  const html = await openPage("/serie/1-serie-completa");

  expect(html).toMatch(/<title>Série Completa · MeAnime<\/title>/);
  expect(html).toMatch(/<h1[^>]*>Série Completa<\/h1>/);
  expect(html).toMatch(/<p[^>]*>Série · 2014 · 12 episódios · Animação<\/p>/);
  expect(html).toMatch(/<p[^>]*>Sinopse da série completa\.<\/p>/);
});

test("shows that it is a movie, with its year and duration", async () => {
  expect(await openPage("/filme/2-filme-so-com-teaser")).toMatch(
    /<p[^>]*>Filme · 2001 · 125 min · Animação<\/p>/,
  );
});

test("shows a single episode in the singular", async () => {
  expect(await openPage("/serie/3-serie-da-netflix")).toMatch(
    /<p[^>]*>Série · 1 episódio · Animação<\/p>/,
  );
});

test.each([
  {
    path: "/filme/11-serie-completa-o-filme",
    link: { href: "/serie/1-serie-completa", text: "Série Completa" },
  },
  {
    path: "/filme/11-serie-completa-o-filme?streaming=netflix",
    link: {
      href: "/serie/1-serie-completa?streaming=netflix",
      text: "Série Completa",
    },
  },
  {
    path: "/filme/16-kabaneri-vida-em-chamas",
    link: { href: "/serie/15-fortaleza-de-ferro", text: "Fortaleza de Ferro" },
  },
  { path: "/filme/14-o-filme", link: { href: "/serie/6", text: "番組" } },
])("$path links to the series it is part of", async ({ path, link }) => {
  expect(findParentLink(await openPage(path))).toEqual(link);
});

test.each([
  { path: "/filme/2-filme-so-com-teaser", reason: "no series has its name" },
  {
    path: "/filme/12-animacao-americana-o-filme",
    reason: "the series is not Japanese",
  },
  {
    path: "/filme/13-drama-japones-o-filme",
    reason: "the series is not animated",
  },
  { path: "/serie/1-serie-completa", reason: "it is a series itself" },
])("$path links to no series because $reason", async ({ path }) => {
  expect(await openPage(path)).not.toContain("Faz parte de");
});

test("plays the YouTube trailer even when other videos come first", async () => {
  expect(listPlayers(await openPage("/serie/1-serie-completa"))).toEqual([
    "https://www.youtube-nocookie.com/embed/trailer",
  ]);
});

test("plays another video when there is no trailer", async () => {
  expect(listPlayers(await openPage("/filme/2-filme-so-com-teaser"))).toEqual([
    "https://www.youtube-nocookie.com/embed/teaser",
  ]);
});

test("shows no player when there is no video", async () => {
  expect(listPlayers(await openPage("/serie/3-serie-da-netflix"))).toEqual([]);
});

test("links Crunchyroll and its Prime Video channel to TMDB in a new tab", async () => {
  const href = "https://tmdb.test/tv/1/watch";

  expect(listNewTabLinks(await openPage("/serie/1-serie-completa"))).toEqual([
    { href, text: "Crunchyroll" },
    { href, text: "Crunchyroll (canal no Prime Video)" },
  ]);
});

test.each([
  {
    path: "/filme/2-filme-so-com-teaser",
    offer: "free",
    link: { href: "https://tmdb.test/movie/2/watch", text: "Crunchyroll" },
  },
  {
    path: "/serie/10-serie-gratis-com-anuncios",
    offer: "free with ads",
    link: { href: "https://tmdb.test/tv/10/watch", text: "Pluto TV" },
  },
])("links a service where the anime is $offer", async ({ path, link }) => {
  expect(listNewTabLinks(await openPage(path))).toEqual([link]);
});

test("lists a service once when it also has a plan with ads", async () => {
  expect(listNewTabLinks(await openPage("/serie/3-serie-da-netflix"))).toEqual([
    { href: "https://tmdb.test/tv/3/watch", text: "Netflix" },
  ]);
});

test.each([
  { path: "/serie/6", reason: "is on no service" },
  { path: "/filme/7-filme-so-para-alugar", reason: "can only be rented" },
])("says it is not on streaming when it $reason", async ({ path }) => {
  const html = await openPage(path);

  expect(html).toMatch(
    /<p[^>]*>Não encontramos este anime nos streamings do Brasil\.<\/p>/,
  );
  expect(listNewTabLinks(html)).toEqual([]);
});

test("keeps the drawn streaming service selected for the next draw", async () => {
  const html = await openPage("/serie/3-serie-da-netflix?streaming=netflix");
  const selected = [...html.matchAll(/<option\s[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => /\sselected\b/.test(tag));

  expect(selected.map((tag) => readAttribute(tag, "value"))).toEqual([
    "netflix",
  ]);
});

test("shows the credits required by TMDB", async () => {
  const html = await openPage("/serie/1-serie-completa");
  const footer = html.match(/<footer[^>]*>(.*?)<\/footer>/s)?.[1] ?? "";

  expect(footer).toMatch(/<img[^>]*\salt="TMDB"/);
  expect(footer).toContain("JustWatch");
  expect(footer).toContain(
    "This product uses the TMDB API but is not endorsed or certified by TMDB.",
  );
});

test.each([
  { path: "/serie/999", reason: "the anime does not exist" },
  { path: "/filme/1", reason: "the id belongs to a series" },
  { path: "/livro/1", reason: "the kind is unknown" },
  { path: "/serie/999-nome", reason: "the named anime does not exist" },
  { path: "/serie/abc", reason: "the id is not a number" },
  { path: "/serie/1abc", reason: "the id is followed by other text" },
])("GET $path returns 404 because $reason", async ({ path }) => {
  const response = await fetch(`${baseUrl}${path}`);

  expect(response.status).toBe(404);
});
