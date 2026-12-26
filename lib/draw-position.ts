import type { Kind } from "./tmdb";

const RESULTS_PER_PAGE = 20;

interface DrawPosition {
  kind: Kind;
  page: number;
  index: number;
}

export function locateDraw(
  position: number,
  seriesTotal: number,
): DrawPosition {
  const isSeries = position < seriesTotal;
  const offset = isSeries ? position : position - seriesTotal;
  return {
    kind: isSeries ? "serie" : "filme",
    page: Math.floor(offset / RESULTS_PER_PAGE) + 1,
    index: offset % RESULTS_PER_PAGE,
  };
}
