import { Suspense } from "react";

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Suggester } from "@/components/Suggester";
import { Trailer } from "@/components/Trailer";
import {
  animeOptions,
  animes,
  getAnime,
  getLanguageLabel,
  type AnimePlatform,
  type CatalogAnime,
} from "@/lib/animes";
import { PLATFORMS } from "@/lib/platforms";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return animes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const anime = getAnime((await params).slug);
  if (!anime) return {};

  return {
    title: `${anime.title} | MeAnime`,
    description: anime.synopsis,
  };
}

export default async function AnimePage({ params }: Props) {
  const anime = getAnime((await params).slug);
  if (!anime) notFound();

  return (
    <>
      <Header>
        <Suspense>
          <Suggester options={animeOptions} variant="header" />
        </Suspense>
      </Header>

      <main>
        <Hero anime={anime} />

        <div className="mx-auto flex max-w-284 gap-44 pt-28 pb-25">
          {/* Reserved ad slot */}
          <div aria-hidden className="h-150 w-40 shrink-0 bg-[#fefed9]" />

          <div className="-mt-12 flex min-w-0 flex-1 flex-col gap-12">
            <Section title="Onde assistir">
              <ul className="flex flex-wrap gap-4">
                {anime.platforms.map((platform) => (
                  <li key={platform.id}>
                    <PlatformLink platform={platform} />
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Sinopse">
              <p>{anime.synopsis}</p>
            </Section>

            {anime.trailerId && (
              <Section title="Trailer">
                <Trailer
                  key={anime.slug}
                  id={anime.trailerId}
                  title={anime.title}
                />
              </Section>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function Hero({ anime }: { anime: CatalogAnime }) {
  const isSameTitle =
    anime.englishTitle?.toLowerCase() === anime.title.toLowerCase();
  const subtitle = [!isSameTitle && anime.englishTitle, anime.nativeTitle]
    .filter(Boolean)
    .join(" • ");

  // The source counts some multi-season anime as a single season, so "1" isn't
  // reliable enough to show.
  const details = [
    anime.year,
    anime.seasons > 1 && `${anime.seasons} temporadas`,
    `${anime.episodes} episódios`,
  ]
    .filter(Boolean)
    .join(" • ");

  return (
    <section className="relative bg-[#191919]">
      {anime.banner && (
        <Image
          src={anime.banner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
      )}
      <div className="relative mx-auto flex h-110.75 max-w-284 gap-16">
        <Image
          src={anime.cover}
          alt={`Capa de ${anime.title}`}
          width={272}
          height={407}
          priority
          className="mt-25 h-101.75 w-68 shrink-0 rounded-[20px] object-cover shadow-lg"
        />
        <div className="flex min-w-0 flex-1 flex-col justify-end gap-4 pb-16 text-white">
          <div className="flex flex-col gap-2">
            <h1 className="text-[64px] leading-[1.1] font-bold text-balance">
              {anime.title}
            </h1>
            <p className="text-2xl leading-tight font-medium">{subtitle}</p>
          </div>
          <p className="font-semibold">{details}</p>
          <ul className="flex flex-wrap gap-2">
            {anime.genres.map((genre) => (
              <li
                key={genre}
                className="rounded-lg bg-[#767676] px-2 py-0.5 text-sm font-semibold"
              >
                {genre}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl leading-tight font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function PlatformLink({ platform }: { platform: AnimePlatform }) {
  const language = getLanguageLabel(platform);

  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noreferrer"
      className="flex h-13.25 items-center gap-2 rounded bg-[#ededed] px-4 leading-tight font-semibold hover:bg-neutral-300"
    >
      <span aria-hidden className="size-8 bg-[#d9d9d9]" />
      <span className="flex flex-col">
        {PLATFORMS[platform.id]}
        {language && <span className="text-sm text-[#4d4d4d]">{language}</span>}
      </span>
    </a>
  );
}
