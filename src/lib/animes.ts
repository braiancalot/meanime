import data from "@/data/animes.json";
import type { PlatformId } from "@/lib/platforms";

export type AnimePlatform = {
  id: PlatformId;
  url: string;
  /**
   * "unknown" means a dub exists somewhere, but we couldn't confirm it on this
   * platform. In that case the UI must not claim any language.
   */
  dub: "yes" | "no" | "unknown";
  subtitled: boolean;
};

export type CatalogAnime = {
  slug: string;
  title: string;
  englishTitle: string | null;
  nativeTitle: string | null;
  year: number;
  seasons: number;
  episodes: number;
  genres: string[];
  synopsis: string;
  cover: string;
  banner: string | null;
  trailerId: string | null;
  platforms: AnimePlatform[];
};

/** The part of an anime the browser needs to draw a suggestion. */
export type AnimeOption = Pick<CatalogAnime, "slug"> & {
  platforms: Pick<AnimePlatform, "id" | "dub" | "subtitled">[];
};

export const animes = data as CatalogAnime[];

export const animeOptions: AnimeOption[] = animes.map((anime) => ({
  slug: anime.slug,
  platforms: anime.platforms.map(({ id, dub, subtitled }) => ({
    id,
    dub,
    subtitled,
  })),
}));

export function getAnime(slug: string) {
  return animes.find((anime) => anime.slug === slug);
}

export function getLanguageLabel({ dub, subtitled }: AnimePlatform) {
  if (dub === "unknown") return null;
  if (dub === "yes") return subtitled ? "Dublado e legendado" : "Dublado";
  return subtitled ? "Legendado" : null;
}
