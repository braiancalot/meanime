import type { GetAnimeByPageQuery } from "@/graphql/generated/anilist";

export type AnilistAnime = NonNullable<
  NonNullable<NonNullable<GetAnimeByPageQuery["Page"]>["anime"]>[number]
>;

export type Anime = AnilistAnime;
