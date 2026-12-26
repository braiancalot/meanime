import type { Kind } from "./tmdb";

interface AnimeAddress {
  kind: Kind;
  id: string;
  title: string;
}

function slugify(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function buildAnimeSegment({ id, title }: AnimeAddress): string {
  const slug = slugify(title);
  return slug ? `${id}-${slug}` : id;
}

export function buildAnimePath(
  anime: AnimeAddress,
  streaming?: string,
): string {
  const query = streaming ? `?${new URLSearchParams({ streaming })}` : "";
  return `/${anime.kind}/${buildAnimeSegment(anime)}${query}`;
}

export function parseAnimeId(segment: string): string | null {
  return segment.match(/^(\d+)(?:-.*)?$/)?.[1] ?? null;
}
