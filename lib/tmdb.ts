import "server-only";

const DEFAULT_API_URL = "https://api.themoviedb.org/3";
const ONE_DAY_IN_SECONDS = 86_400;

export const TMDB_TYPES = { serie: "tv", filme: "movie" } as const;

export type Kind = keyof typeof TMDB_TYPES;

export function isKind(value: string): value is Kind {
  return Object.hasOwn(TMDB_TYPES, value);
}

export async function requestTmdb<T>(
  path: string,
  params: Record<string, string>,
): Promise<T | null> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) throw new Error("TMDB_API_KEY is missing from .env.local");

  const apiUrl = process.env.TMDB_API_URL ?? DEFAULT_API_URL;
  const query = new URLSearchParams({
    ...params,
    language: "pt-BR",
    api_key: apiKey,
  });
  const response = await fetch(`${apiUrl}${path}?${query}`, {
    next: { revalidate: ONE_DAY_IN_SECONDS },
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`TMDB returned ${response.status} for ${path}, not 200`);
  }
  return response.json() as Promise<T>;
}
