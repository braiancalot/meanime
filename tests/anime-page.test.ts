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

function listPlayers(html: string) {
  return [...html.matchAll(/<iframe\s[^>]*>/g)].map(([tag]) =>
    readAttribute(tag, "src"),
  );
}

test("shows the title, facts and synopsis of a series", async () => {
  const html = await openPage("/serie/1");

  expect(html).toMatch(/<title>Série Completa \| MeAnime<\/title>/);
  expect(html).toMatch(/<h1[^>]*>Série Completa<\/h1>/);
  expect(html).toMatch(/<p[^>]*>2014 · 12 episódios · Animação<\/p>/);
  expect(html).toMatch(/<p[^>]*>Sinopse da série completa\.<\/p>/);
});

test("shows the year and duration of a movie", async () => {
  expect(await openPage("/filme/2")).toMatch(
    /<p[^>]*>2001 · 125 min · Animação<\/p>/,
  );
});

test("shows a single episode in the singular", async () => {
  expect(await openPage("/serie/3")).toMatch(
    /<p[^>]*>1 episódio · Animação<\/p>/,
  );
});

test("plays the YouTube trailer even when other videos come first", async () => {
  expect(listPlayers(await openPage("/serie/1"))).toEqual([
    "https://www.youtube-nocookie.com/embed/trailer",
  ]);
});

test("plays another video when there is no trailer", async () => {
  expect(listPlayers(await openPage("/filme/2"))).toEqual([
    "https://www.youtube-nocookie.com/embed/teaser",
  ]);
});

test("shows no player when there is no video", async () => {
  expect(listPlayers(await openPage("/serie/3"))).toEqual([]);
});

test("links Crunchyroll and its Prime Video channel to TMDB in a new tab", async () => {
  const href = "https://tmdb.test/tv/1/watch";

  expect(listNewTabLinks(await openPage("/serie/1"))).toEqual([
    { href, text: "Crunchyroll" },
    { href, text: "Crunchyroll (canal no Prime Video)" },
  ]);
});

test.each([
  {
    path: "/filme/2",
    offer: "free",
    link: { href: "https://tmdb.test/movie/2/watch", text: "Crunchyroll" },
  },
  {
    path: "/serie/10",
    offer: "free with ads",
    link: { href: "https://tmdb.test/tv/10/watch", text: "Pluto TV" },
  },
])("links a service where the anime is $offer", async ({ path, link }) => {
  expect(listNewTabLinks(await openPage(path))).toEqual([link]);
});

test("lists a service once when it also has a plan with ads", async () => {
  expect(listNewTabLinks(await openPage("/serie/3"))).toEqual([
    { href: "https://tmdb.test/tv/3/watch", text: "Netflix" },
  ]);
});

test.each([
  { path: "/serie/6", reason: "is on no service" },
  { path: "/filme/7", reason: "can only be rented" },
])("says it is not on streaming when it $reason", async ({ path }) => {
  const html = await openPage(path);

  expect(html).toMatch(
    /<p[^>]*>Não encontramos este anime nos streamings do Brasil\.<\/p>/,
  );
  expect(listNewTabLinks(html)).toEqual([]);
});

test("keeps the drawn streaming service selected for the next draw", async () => {
  const html = await openPage("/serie/3?streaming=netflix");
  const selected = [...html.matchAll(/<option\s[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => /\sselected\b/.test(tag));

  expect(selected.map((tag) => readAttribute(tag, "value"))).toEqual([
    "netflix",
  ]);
});

test("shows the credits required by TMDB", async () => {
  const html = await openPage("/serie/1");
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
  { path: "/serie/abc", reason: "the id is not a number" },
])("GET $path returns 404 because $reason", async ({ path }) => {
  const response = await fetch(`${baseUrl}${path}`);

  expect(response.status).toBe(404);
});
