import Link from "next/link";

export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="mx-auto flex h-20 w-full max-w-284 items-center justify-between">
      <Link href="/" className="flex items-center gap-4">
        <span aria-hidden className="size-10 bg-black" />
        <span className="font-logo text-[32px] leading-none font-extrabold">
          MeAnime
        </span>
      </Link>
      {children}
    </header>
  );
}
