import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

import { ANIMATION, TITLES, type FakeTitle } from "./fake-tmdb-titles";

export const FAKE_API_KEY = "fake-key";

const RESULTS_PER_PAGE = 20;
const OFFER_TYPES = ["flatrate", "free", "ads", "rent"] as const;

function nameField({ type }: FakeTitle) {
  return type === "tv" ? "name" : "title";
}

function localizedOverview(title: FakeTitle, params: URLSearchParams) {
  return params.get("language") === "pt-BR"
    ? title.overview
    : `English: ${title.overview}`;
}

function isOffered({ offers }: FakeTitle, params: URLSearchParams): boolean {
  if (params.get("watch_region") !== "BR") return true;
  const types =
    params.get("with_watch_monetization_types") ?? OFFER_TYPES.join("|");
  const serviceId = params.get("with_watch_providers");
  return OFFER_TYPES.filter((type) => types.split("|").includes(type))
    .flatMap((type) => offers[type] ?? [])
    .some((p) => !serviceId || String(p.provider_id) === serviceId);
}

function discover(type: string, params: URLSearchParams) {
  const language = params.get("with_original_language");
  const genreId = params.get("with_genres");
  const matches = TITLES.filter(
    (title) =>
      title.type === type &&
      (!language || (title.language ?? "ja") === language) &&
      (!genreId || String(title.genreId ?? ANIMATION) === genreId) &&
      isOffered(title, params),
  );
  const start = (Number(params.get("page") ?? 1) - 1) * RESULTS_PER_PAGE;
  return {
    total_results: matches.length,
    results: matches.slice(start, start + RESULTS_PER_PAGE).map((title) => ({
      id: title.id,
      [nameField(title)]: title.title,
      overview: localizedOverview(title, params),
    })),
  };
}

function searchSeries(params: URLSearchParams) {
  const query = params.get("query")?.toLowerCase();
  if (!query) return { results: [] };
  return {
    results: TITLES.filter(
      ({ type, title, originalTitle = title }) =>
        type === "tv" &&
        `${title}\n${originalTitle}`.toLowerCase().includes(query),
    ).map(({ id, title, originalTitle, language, genreId }) => ({
      id,
      name: title,
      original_name: originalTitle ?? title,
      original_language: language ?? "ja",
      genre_ids: [genreId ?? ANIMATION],
    })),
  };
}

function listVideos({ videos = [] }: FakeTitle, params: URLSearchParams) {
  const languages = params.get("include_video_language")?.split(",") ?? ["pt"];
  return videos.filter((video) => languages.includes(video.iso_639_1));
}

function describe(title: FakeTitle, params: URLSearchParams) {
  const appended = params.get("append_to_response")?.split(",") ?? [];
  return {
    [nameField(title)]: title.title,
    [`original_${nameField(title)}`]: title.originalTitle ?? title.title,
    overview: localizedOverview(title, params),
    poster_path: `/poster-${title.id}.jpg`,
    genres: [{ id: ANIMATION, name: "Animação" }],
    ...(appended.includes("videos") && {
      videos: { results: listVideos(title, params) },
    }),
    ...(appended.includes("watch/providers") && {
      "watch/providers": {
        results: title.offers.link ? { BR: title.offers } : {},
      },
    }),
    ...title.extraDetails,
  };
}

function answer(url: URL): object | null {
  const [, section, name] = url.pathname.split("/");
  if (section === "discover") return discover(name, url.searchParams);
  if (url.pathname === "/search/tv") return searchSeries(url.searchParams);

  const title = TITLES.find(
    ({ type, id }) => type === section && String(id) === name,
  );
  return title ? describe(title, url.searchParams) : null;
}

export async function startFakeTmdb() {
  const server = createServer((request, response) => {
    const url = new URL(request.url ?? "/", "http://localhost");
    const hasKey = url.searchParams.get("api_key") === FAKE_API_KEY;
    const body = hasKey ? answer(url) : null;
    const errorStatus = hasKey ? 404 : 401;
    response.writeHead(body ? 200 : errorStatus, {
      "content-type": "application/json",
    });
    response.end(JSON.stringify(body ?? {}));
  }).listen(0);
  await once(server, "listening");
  const { port } = server.address() as AddressInfo;
  return {
    url: `http://localhost:${port}`,
    close: () => server.close(),
  };
}
