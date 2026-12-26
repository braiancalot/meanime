import { locateDraw } from "./draw-position";
import { requestTmdb, TMDB_TYPES, type Kind } from "./tmdb";

const MAX_DRAW_ATTEMPTS = 5;

interface DiscoverPage {
  total_results: number;
  results: { id: number; name?: string; title?: string; overview: string }[];
}

async function discover(kind: Kind, page: number, serviceId: string | null) {
  const result = await requestTmdb<DiscoverPage>(
    `/discover/${TMDB_TYPES[kind]}`,
    {
      ...(serviceId && { with_watch_providers: serviceId }),
      with_watch_monetization_types: "flatrate|free|ads",
      watch_region: "BR",
      with_original_language: "ja",
      with_genres: "16",
      include_adult: "false",
      page: String(page),
    },
  );
  return result ?? { total_results: 0, results: [] };
}

export async function drawAnime(serviceId: string | null) {
  const [series, movies] = await Promise.all([
    discover("serie", 1, serviceId),
    discover("filme", 1, serviceId),
  ]);
  const total = series.total_results + movies.total_results;

  for (let attempt = 0; attempt < MAX_DRAW_ATTEMPTS; attempt++) {
    const position = Math.floor(Math.random() * total);
    const { kind, page, index } = locateDraw(position, series.total_results);
    const { results } = await discover(kind, page, serviceId);
    const picked = results[index];
    if (picked?.overview) {
      const title = picked.name ?? picked.title ?? "";
      return { kind, id: String(picked.id), title };
    }
  }
  return null;
}
