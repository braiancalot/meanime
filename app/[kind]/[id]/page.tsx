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
import { isKind } from "@/lib/tmdb";
import { DrawForm } from "../../draw-form";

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

function WhereToWatch({ anime }: { anime: Anime }) {
  const { watchUrl } = anime;
  if (!watchUrl || anime.services.length === 0) {
    return <p>Não encontramos este anime nos streamings do Brasil.</p>;
  }
  return (
    <>
      <ul className="flex flex-wrap gap-3">
        {anime.services.map((service) => (
          <li key={service.id}>
            <a
              href={watchUrl}
              target="_blank"
              className="flex items-center gap-2 rounded-lg border border-neutral-200 py-2 pr-4 pl-2 hover:border-neutral-400"
            >
              <Image
                src={service.logoUrl}
                alt=""
                width={32}
                height={32}
                unoptimized
                className="rounded"
              />
              {service.name}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-neutral-500">
        Os links abrem pela página do TMDB.
      </p>
    </>
  );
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

  const facts = [anime.year, anime.length, ...anime.genres].filter(Boolean);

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
