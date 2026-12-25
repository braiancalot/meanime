"use client";

import { useEffect, useRef, useState } from "react";

import { useParams, useRouter, useSearchParams } from "next/navigation";

import type { AnimeOption } from "@/lib/animes";
import {
  VERSIONS,
  filtersToQuery,
  parseFilters,
  pickRandom,
  type Filters,
  type Version,
} from "@/lib/filters";
import { PLATFORMS, PLATFORM_IDS, type PlatformId } from "@/lib/platforms";

type Props = {
  options: AnimeOption[];
  variant: "home" | "header";
};

export function Suggester({ options, variant }: Props) {
  const router = useRouter();
  const { slug } = useParams<{ slug?: string }>();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(() =>
    parseFilters(new URLSearchParams(searchParams)),
  );
  const [isEmpty, setIsEmpty] = useState(false);

  function updateFilters(next: Filters) {
    setFilters(next);
    setIsEmpty(false);
  }

  function suggest() {
    const anime = pickRandom(options, filters, slug);
    setIsEmpty(!anime);
    if (anime) router.push(`/anime/${anime.slug}${filtersToQuery(filters)}`);
  }

  const isHome = variant === "home";

  return (
    <div
      className={
        isHome
          ? "relative flex flex-col items-center gap-4"
          : "relative flex flex-row-reverse items-center gap-8"
      }
    >
      <button
        type="button"
        onClick={suggest}
        className={`cursor-pointer rounded-lg bg-black font-semibold text-white hover:bg-neutral-800 active:bg-neutral-700 ${
          isHome ? "h-14 w-92 text-[32px]" : "h-11 w-39.5 text-xl"
        }`}
      >
        Me anime
      </button>

      <div className="flex items-center gap-6 font-semibold whitespace-nowrap">
        <PlatformSelect
          selected={filters.platforms}
          onChange={(platforms) => updateFilters({ ...filters, platforms })}
        />
        <VersionSelect
          version={filters.version}
          onChange={(version) => updateFilters({ ...filters, version })}
        />
      </div>

      <p
        role="status"
        className={`absolute top-full text-sm whitespace-nowrap text-neutral-600 ${
          isHome ? "pt-4" : "right-0 pt-1"
        }`}
      >
        {isEmpty && "Nenhum anime com esses filtros. Tente mudar a seleção."}
      </p>
    </div>
  );
}

function PlatformSelect({
  selected,
  onChange,
}: {
  selected: PlatformId[];
  onChange: (platforms: PlatformId[]) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  function toggle(id: PlatformId) {
    const next = PLATFORM_IDS.filter((platform) =>
      platform === id ? !selected.includes(id) : selected.includes(platform),
    );
    // Every platform checked is the same as no filter.
    onChange(next.length === PLATFORM_IDS.length ? [] : next);
  }

  const label =
    selected.length > 0
      ? selected.map((id) => PLATFORMS[id]).join(", ")
      : "Todas";

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex cursor-pointer items-center gap-2 py-2"
      >
        <span className="text-neutral-600">Plataforma:</span>
        {label}
        <Chevron />
      </button>

      {isOpen && (
        <fieldset className="absolute top-full left-0 z-10 flex min-w-full flex-col rounded-lg border border-neutral-300 bg-white p-2 shadow-lg">
          <legend className="sr-only">Plataformas</legend>
          <Option checked={selected.length === 0} onChange={() => onChange([])}>
            Todas
          </Option>
          {PLATFORM_IDS.map((id) => (
            <Option
              key={id}
              checked={selected.includes(id)}
              onChange={() => toggle(id)}
            >
              {PLATFORMS[id]}
            </Option>
          ))}
        </fieldset>
      )}
    </div>
  );
}

function Option({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded p-2 hover:bg-neutral-100">
      <input
        type="checkbox"
        name="plataforma"
        checked={checked}
        onChange={onChange}
        className="size-4 accent-black"
      />
      {children}
    </label>
  );
}

function VersionSelect({
  version,
  onChange,
}: {
  version: Version;
  onChange: (version: Version) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-neutral-600">Versão:</span>
      <span className="relative flex items-center">
        <select
          name="versao"
          value={version}
          onChange={(event) => onChange(event.target.value as Version)}
          className="field-sizing-content cursor-pointer appearance-none bg-transparent py-2 pr-6"
        >
          {Object.entries(VERSIONS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-0">
          <Chevron />
        </span>
      </span>
    </label>
  );
}

function Chevron() {
  return (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
