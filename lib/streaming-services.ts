export const STREAMING_SERVICES = [
  { slug: "crunchyroll", name: "Crunchyroll", tmdbId: "283" },
  { slug: "netflix", name: "Netflix", tmdbId: "8" },
  { slug: "prime-video", name: "Prime Video", tmdbId: "119" },
  { slug: "disney-plus", name: "Disney+", tmdbId: "337" },
];

export function findStreamingService(slug: string | null | undefined) {
  return STREAMING_SERVICES.find((service) => service.slug === slug);
}
