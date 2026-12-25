"use client";

import { useState } from "react";

import Image from "next/image";

export function Trailer({ id, title }: { id: string; title: string }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={`Trailer de ${title}`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        className="aspect-video w-full"
      />
    );
  }

  return (
    <button
      type="button"
      aria-label={`Assistir ao trailer de ${title}`}
      onClick={() => setIsPlaying(true)}
      className="group relative flex aspect-video w-full cursor-pointer items-center justify-center bg-[#d9d9d9]"
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        fill
        sizes="800px"
        className="object-cover grayscale"
      />
      <svg
        aria-hidden
        viewBox="0 0 64 80"
        className="relative h-20 w-16 fill-white drop-shadow-lg group-hover:fill-neutral-200"
      >
        <path d="M0 0 64 40 0 80Z" />
      </svg>
    </button>
  );
}
