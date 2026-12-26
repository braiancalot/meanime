import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getAnime, type Anime } from "@/lib/anime";
import {
  buildAnimePath,
  buildAnimeSegment,
  parseAnimeId,
} from "@/lib/anime-path";
import { isKind, type Kind } from "@/lib/tmdb";
import { DrawForm } from "../../draw-form";
import { WhereToWatch } from "./where-to-watch";

const KIND_LABELS: Record<Kind, string> = { serie: "Série", filme: "Filme" };

interface AnimePageProps {
  params: Promise<{ kind: string; id: string }>;
  searchParams: Promise<{ streaming?: string }>;
}

async function loadAnime(params: AnimePageProps["params"]): Promise<Anime> {
  const { kind, id: segment } = await params;
  const id = parseAnimeId(segment);
  if (!isKind(kind) || !id) notFound();
  return (await getAnime(kind, id)) ?? notFound();
}

export async function generateMetadata({
  params,
}: AnimePageProps): Promise<Metadata> {
  const anime = await loadAnime(params);
  return { title: `${anime.title} · MeAnime`, description: anime.synopsis };
}

export default async function AnimePage({
  params,
  searchParams,
}: AnimePageProps) {
  const anime = await loadAnime(params);
  const { id: segment } = await params;
  const { streaming } = await searchParams;
  if (segment !== buildAnimeSegment(anime)) {
    permanentRedirect(buildAnimePath(anime, streaming));
  }

  const facts = [
    KIND_LABELS[anime.kind],
    anime.year,
    anime.length,
    ...anime.genres,
  ].filter(Boolean);

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-xl font-bold">
          MeAnime
        </Link>
        <DrawForm buttonLabel="Sugerir outro" selectedService={streaming} />
      </header>
      <article className="grid gap-8 sm:grid-cols-[260px_1fr]">
        {anime.posterUrl && (
          <Image
            src={anime.posterUrl}
            alt={`Capa de ${anime.title}`}
            width={500}
            height={750}
            unoptimized
            priority
            className="w-full max-w-65 rounded-xl"
          />
        )}
        <div className="flex flex-col gap-5">
          <h1 className="text-3xl font-bold">{anime.title}</h1>
          <p className="text-neutral-600">{facts.join(" · ")}</p>
          {anime.parentSeries && (
            <p>
              Faz parte de{" "}
              <Link
                href={buildAnimePath(anime.parentSeries, streaming)}
                className="underline"
              >
                {anime.parentSeries.title}
              </Link>
            </p>
          )}
          <p className="leading-relaxed">{anime.synopsis}</p>
          <h2 className="text-lg font-semibold">Onde assistir</h2>
          <WhereToWatch anime={anime} />
        </div>
      </article>
      {anime.videoUrl && (
        <iframe
          src={anime.videoUrl}
          title={`Vídeo de ${anime.title}`}
          loading="lazy"
          allowFullScreen
          className="aspect-video w-full rounded-xl"
        />
      )}
      <footer className="flex items-center gap-4 text-sm text-neutral-500">
        <Image
          src="/tmdb-logo.svg"
          alt="TMDB"
          width={123}
          height={16}
          unoptimized
        />
        <p>
          Dados do TMDB. Disponibilidade nos streamings por JustWatch. This
          product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </footer>
    </main>
  );
}
