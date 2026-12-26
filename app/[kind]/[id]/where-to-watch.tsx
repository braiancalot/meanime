import Image from "next/image";
import type { Anime } from "@/lib/anime";

export function WhereToWatch({ anime }: { anime: Anime }) {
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
