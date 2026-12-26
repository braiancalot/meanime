import { expect, inject, test } from "vitest";

import { readAttribute } from "./html";

const baseUrl = inject("baseUrl");

// Large enough that a correct draw failing these tests by chance is negligible.
const DRAW_COUNT = 200;

const ALL_DRAWABLE = [
  "/filme/2-filme-so-com-teaser",
  "/serie/1-serie-completa",
  "/serie/10-serie-gratis-com-anuncios",
  "/serie/121-serie-21-do-prime-video",
  "/serie/3-serie-da-netflix",
];

async function draw(query = ""): Promise<string> {
  const response = await fetch(`${baseUrl}/sortear${query}`, {
    redirect: "manual",
  });
  expect(response.status).toBe(307);
  return response.headers.get("location") ?? "";
}

async function drawMany(query = ""): Promise<string[]> {
  return Promise.all(Array.from({ length: DRAW_COUNT }, () => draw(query)));
}

test.each(["/", "/serie/1-serie-completa"])(
  "GET %s has a form that draws with the chosen streaming service",
  async (path) => {
    const html = await (await fetch(`${baseUrl}${path}`)).text();
    const [, formTag, content] =
      html.match(/(<form\s[^>]*>)(.*?)<\/form>/s) ?? [];
    const options = [...content.matchAll(/<option\s[^>]*>/g)];

    expect(readAttribute(formTag, "action")).toBe("/sortear");
    expect(content).toMatch(/<select\s[^>]*name="streaming"/);
    expect(content).toMatch(/<button[\s>]/);
    expect(options.map(([tag]) => readAttribute(tag, "value"))).toEqual([
      "",
      "crunchyroll",
      "netflix",
      "prime-video",
      "disney-plus",
    ]);
  },
);

test("GET /sortear draws every series and movie streaming in Brazil, and nothing else", async () => {
  const destinations = new Set(await drawMany());
  destinations.delete("/");

  expect([...destinations].sort()).toEqual(ALL_DRAWABLE);
});

test("GET /sortear with a streaming service draws only from it and keeps the filter", async () => {
  const destinations = new Set(await drawMany("?streaming=crunchyroll"));

  expect([...destinations].sort()).toEqual([
    "/filme/2-filme-so-com-teaser?streaming=crunchyroll",
    "/serie/1-serie-completa?streaming=crunchyroll",
  ]);
});

test("GET /sortear with an unknown streaming service draws from all of them", async () => {
  const destinations = new Set(await drawMany("?streaming=desconhecido"));
  destinations.delete("/");

  expect([...destinations].sort()).toEqual(ALL_DRAWABLE);
});

test("GET /sortear draws again when the anime has no synopsis in Portuguese", async () => {
  const destinations = await drawMany("?streaming=netflix");
  const failures = destinations.filter((destination) => destination === "/");

  expect(new Set(destinations)).toEqual(
    new Set(["/serie/3-serie-da-netflix?streaming=netflix", "/"]),
  );
  // Half of this catalog has no synopsis: two attempts would fail about 50 times, five about 6.
  expect(failures.length).toBeLessThan(25);
});

test("GET /sortear reaches anime beyond the first page of results", async () => {
  expect(await drawMany("?streaming=prime-video")).toContain(
    "/serie/121-serie-21-do-prime-video?streaming=prime-video",
  );
});

test("GET /sortear goes back to the home page when no anime has a synopsis", async () => {
  expect(await draw("?streaming=disney-plus")).toBe("/");
});
