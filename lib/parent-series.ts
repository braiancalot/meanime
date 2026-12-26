const JAPANESE = "ja";
const ANIMATION_GENRE = 16;
const SUBTITLE_START = /\s*[:：–]\s*|\s+-\s*|\s+(?:o filme|the movie|film)\b/i;

export interface MovieTitles {
  title: string;
  originalTitle: string;
}

export interface SeriesResult {
  id: number;
  name: string;
  original_name: string;
  original_language: string;
  genre_ids: number[];
}

function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}

export function removeSubtitle(title: string): string {
  return title.split(SUBTITLE_START)[0].trim();
}

export function findParentSeries(
  { title, originalTitle }: MovieTitles,
  results: SeriesResult[],
): SeriesResult | undefined {
  const seriesName = normalizeTitle(removeSubtitle(title));
  const movieOriginal = normalizeTitle(originalTitle);
  const candidates = results.filter(
    (series) =>
      series.original_language === JAPANESE &&
      series.genre_ids.includes(ANIMATION_GENRE),
  );
  return (
    candidates.find(({ name }) => normalizeTitle(name) === seriesName) ??
    candidates.find(({ original_name }) =>
      movieOriginal.startsWith(`${normalizeTitle(original_name)} `),
    )
  );
}
