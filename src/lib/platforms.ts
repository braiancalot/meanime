export const PLATFORMS = {
  netflix: "Netflix",
  crunchyroll: "Crunchyroll",
  prime: "Prime Video",
} as const;

export type PlatformId = keyof typeof PLATFORMS;

export const PLATFORM_IDS = Object.keys(PLATFORMS) as PlatformId[];
