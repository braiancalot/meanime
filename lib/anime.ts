import {
  findParentSeries,
  removeSubtitle,
  type MovieTitles,
  type SeriesResult,
} from "./parent-series";
import { requestTmdb, TMDB_TYPES, type Kind } from "./tmdb";

interface Provider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
}

interface Offers {
  link: string;
  flatrate?: Provider[];
  free?: Provider[];
  ads?: Provider[];
}

interface Video {
  key: string;
  site: string;
  type: string;
}

interface Details {
  name?: string;
  title?: string;
  original_title?: string;
  overview: string;
  poster_path: string | null;
  first_air_date?: string;
  release_date?: string;
  number_of_episodes?: number;
  runtime?: number;
  genres: { id: number; name: string }[];
  videos: { results: Video[] };
  "watch/providers": { results: { BR?: Offers } };
}

export interface Anime {
  kind: Kind;
  id: string;
  title: string;
  synopsis: string;
  posterUrl: string | null;
  year: string;
  length: string | null;
  genres: string[];
  videoUrl: string | null;
  watchUrl: string | null;
  services: { id: number; name: string; logoUrl: string }[];
  parentSeries: { kind: Kind; id: string; title: string } | null;
}

function listServices(offers: Offers | undefined): Anime["services"] {
  const providers = [
    ...(offers?.flatrate ?? []),
    ...(offers?.free ?? []),
    ...(offers?.ads ?? []),
  ];
  const services = new Map<string, Anime["services"][number]>();
  for (const provider of providers) {
    const name = provider.provider_name
      .replace(/( Standard)? with Ads$/, "")
      .replace(/ Amazon Channel$/, " (canal no Prime Video)");
    if (services.has(name)) continue;
    services.set(name, {
      id: provider.provider_id,
      name,
      logoUrl: `https://image.tmdb.org/t/p/w92${provider.logo_path}`,
    });
  }
  return [...services.values()];
}

function describeLength(details: Details): string | null {
  if (details.number_of_episodes === 1) return "1 episódio";
  if (details.number_of_episodes)
    return `${details.number_of_episodes} episódios`;
  return details.runtime ? `${details.runtime} min` : null;
}

function findVideoUrl(videos: Video[]): string | null {
  const playable = videos.filter((video) => video.site === "YouTube");
  const video =
    playable.find(({ type }) => type === "Trailer") ?? playable.at(0);
  return video ? `https://www.youtube-nocookie.com/embed/${video.key}` : null;
}

async function getParentSeries(
  movie: MovieTitles,
): Promise<Anime["parentSeries"]> {
  const search = await requestTmdb<{ results: SeriesResult[] }>("/search/tv", {
    query: removeSubtitle(movie.title),
  });
  const series = findParentSeries(movie, search?.results ?? []);
  return series
    ? { kind: "serie", id: String(series.id), title: series.name }
    : null;
}

export async function getAnime(kind: Kind, id: string): Promise<Anime | null> {
  const details = await requestTmdb<Details>(`/${TMDB_TYPES[kind]}/${id}`, {
    append_to_response: "videos,watch/providers",
    include_video_language: "pt,en,ja",
  });
  if (!details) return null;

  const title = details.name ?? details.title ?? "";
  const originalTitle = details.original_title ?? "";
  const offers = details["watch/providers"].results.BR;
  return {
    kind,
    id,
    title,
    synopsis: details.overview,
    posterUrl: details.poster_path
      ? `https://image.tmdb.org/t/p/w500${details.poster_path}`
      : null,
    year: (details.first_air_date ?? details.release_date ?? "").slice(0, 4),
    length: describeLength(details),
    genres: details.genres.map((genre) => genre.name),
    videoUrl: findVideoUrl(details.videos.results),
    watchUrl: offers?.link ?? null,
    services: listServices(offers),
    parentSeries:
      kind === "filme" ? await getParentSeries({ title, originalTitle }) : null,
  };
}
