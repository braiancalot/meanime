export const ANIMATION = 16;
const DRAMA = 18;

const NETFLIX = provider(8, "Netflix");
const NETFLIX_WITH_ADS = provider(1796, "Netflix Standard with Ads");
const CRUNCHYROLL = provider(283, "Crunchyroll");
const CRUNCHYROLL_CHANNEL = provider(1968, "Crunchyroll Amazon Channel");
const DISNEY_PLUS = provider(337, "Disney Plus");
const PRIME_VIDEO = provider(119, "Amazon Prime Video");
const PLUTO_TV = provider(300, "Pluto TV");

interface Provider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
}

type Offers = Partial<
  Record<"flatrate" | "free" | "ads" | "rent", Provider[]>
> & { link?: string };

export interface FakeTitle {
  type: "tv" | "movie";
  id: number;
  title: string;
  originalTitle?: string;
  overview: string;
  offers: Offers;
  language?: string;
  genreId?: number;
  videos?: { key: string; site: string; type: string; iso_639_1: string }[];
  extraDetails?: Record<string, unknown>;
}

export const TITLES: FakeTitle[] = [
  {
    type: "tv",
    id: 1,
    title: "Série Completa",
    overview: "Sinopse da série completa.",
    offers: {
      link: "https://tmdb.test/tv/1/watch",
      flatrate: [CRUNCHYROLL, CRUNCHYROLL_CHANNEL],
    },
    videos: [
      {
        key: "abertura",
        site: "YouTube",
        type: "Opening Credits",
        iso_639_1: "en",
      },
      { key: "trailer-vimeo", site: "Vimeo", type: "Trailer", iso_639_1: "en" },
      { key: "trailer", site: "YouTube", type: "Trailer", iso_639_1: "en" },
    ],
    extraDetails: { first_air_date: "2014-07-04", number_of_episodes: 12 },
  },
  {
    type: "movie",
    id: 2,
    title: "Filme Só Com Teaser",
    overview: "Sinopse do filme.",
    offers: { link: "https://tmdb.test/movie/2/watch", free: [CRUNCHYROLL] },
    videos: [
      { key: "teaser", site: "YouTube", type: "Teaser", iso_639_1: "en" },
    ],
    extraDetails: { release_date: "2001-07-20", runtime: 125 },
  },
  {
    type: "tv",
    id: 3,
    title: "Série da Netflix",
    overview: "Sinopse da série da Netflix.",
    offers: {
      link: "https://tmdb.test/tv/3/watch",
      flatrate: [NETFLIX],
      ads: [NETFLIX_WITH_ADS],
    },
    extraDetails: { number_of_episodes: 1 },
  },
  {
    type: "movie",
    id: 4,
    title: "Filme da Netflix Sem Sinopse",
    overview: "",
    offers: { flatrate: [NETFLIX] },
  },
  {
    type: "tv",
    id: 5,
    title: "Série do Disney+ Sem Sinopse",
    overview: "",
    offers: { flatrate: [DISNEY_PLUS] },
  },
  {
    type: "tv",
    id: 6,
    title: "番組",
    overview: "Sinopse da série fora dos streamings.",
    offers: {},
  },
  {
    type: "movie",
    id: 7,
    title: "Filme Só Para Alugar",
    overview: "Sinopse do filme para alugar.",
    offers: { link: "https://tmdb.test/movie/7/watch", rent: [NETFLIX] },
  },
  {
    type: "tv",
    id: 8,
    title: "Animação Americana",
    overview: "Sinopse da animação americana.",
    offers: { flatrate: [NETFLIX] },
    language: "en",
  },
  {
    type: "tv",
    id: 9,
    title: "Drama Japonês",
    overview: "Sinopse do drama japonês.",
    offers: { flatrate: [NETFLIX] },
    genreId: DRAMA,
  },
  {
    type: "tv",
    id: 10,
    title: "Série Grátis com Anúncios",
    overview: "Sinopse da série grátis com anúncios.",
    offers: { link: "https://tmdb.test/tv/10/watch", ads: [PLUTO_TV] },
  },
  {
    type: "movie",
    id: 11,
    title: "Série Completa: O Filme",
    overview: "Sinopse do filme da série completa.",
    offers: {},
  },
  {
    type: "movie",
    id: 12,
    title: "Animação Americana: O Filme",
    overview: "Sinopse do filme da animação americana.",
    offers: {},
  },
  {
    type: "movie",
    id: 13,
    title: "Drama Japonês: O Filme",
    overview: "Sinopse do filme do drama japonês.",
    offers: {},
  },
  {
    type: "movie",
    id: 14,
    title: "番組: O Filme",
    overview: "Sinopse do filme da série fora dos streamings.",
    offers: {},
  },
  {
    type: "tv",
    id: 15,
    title: "Fortaleza de Ferro",
    originalTitle: "Kabaneri",
    overview: "Sinopse da fortaleza de ferro.",
    offers: {},
  },
  {
    type: "movie",
    id: 16,
    title: "Kabaneri: Vida em Chamas",
    originalTitle: "Kabaneri Soushuuhen",
    overview: "Sinopse do filme da fortaleza de ferro.",
    offers: {},
  },
  ...listPrimeVideoTitles(),
];

// Only the last title has a synopsis, so drawing it requires the second page.
function listPrimeVideoTitles(): FakeTitle[] {
  return Array.from({ length: 21 }, (_, index) => ({
    type: "tv",
    id: 101 + index,
    title: `Série ${index + 1} do Prime Video`,
    overview: index === 20 ? "Sinopse da última série." : "",
    offers: { flatrate: [PRIME_VIDEO] },
  }));
}

function provider(id: number, name: string): Provider {
  return { provider_id: id, provider_name: name, logo_path: `/${id}.jpg` };
}
