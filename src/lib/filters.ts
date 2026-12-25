import type { AnimeOption } from "@/lib/animes";
import { PLATFORM_IDS, type PlatformId } from "@/lib/platforms";

export const VERSIONS = {
  any: "Dublado ou legendado",
  dub: "Dublado",
  sub: "Legendado",
} as const;

export type Version = keyof typeof VERSIONS;

export type Filters = {
  /** Empty means every platform. */
  platforms: PlatformId[];
  version: Version;
};

export function parseFilters(params: URLSearchParams): Filters {
  const selected = params.get("plataformas")?.split(",") ?? [];
  const version = params.get("versao");

  return {
    platforms: PLATFORM_IDS.filter((id) => selected.includes(id)),
    version:
      version === "dublado" ? "dub" : version === "legendado" ? "sub" : "any",
  };
}

export function filtersToQuery({ platforms, version }: Filters) {
  const parts: string[] = [];
  if (platforms.length > 0) parts.push(`plataformas=${platforms.join(",")}`);
  if (version !== "any") {
    parts.push(`versao=${version === "dub" ? "dublado" : "legendado"}`);
  }
  return parts.length > 0 ? `?${parts.join("&")}` : "";
}

export function matchesFilters(anime: AnimeOption, filters: Filters) {
  // Both conditions must hold on the same platform: a dub on Crunchyroll is
  // useless to someone who only has Netflix.
  return anime.platforms.some(
    (platform) =>
      (filters.platforms.length === 0 ||
        filters.platforms.includes(platform.id)) &&
      (filters.version === "any" ||
        (filters.version === "dub"
          ? platform.dub === "yes"
          : platform.subtitled)),
  );
}

export function pickRandom(
  options: AnimeOption[],
  filters: Filters,
  currentSlug?: string,
) {
  const matches = options.filter((anime) => matchesFilters(anime, filters));
  const others = matches.filter((anime) => anime.slug !== currentSlug);
  const pool = others.length > 0 ? others : matches;
  return pool[Math.floor(Math.random() * pool.length)];
}
