// These pages are designed but not built yet, so the items aren't links.
const PAGES = ["Feedback", "Sobre", "Termos de uso", "Política de Privacidade"];

export function Footer() {
  return (
    <footer className="flex h-86.5 flex-col items-center justify-center bg-[#797979] text-white">
      <div className="flex items-center gap-4">
        <span aria-hidden className="size-10 bg-[#d9d9d9]" />
        <span className="text-[32px] leading-10 font-bold">MeAnime</span>
      </div>
      <p className="mt-4">Um site para encontrar animes aleatoriamente</p>
      <ul className="mt-8 flex gap-6 leading-tight font-semibold">
        {PAGES.map((page) => (
          <li key={page}>{page}</li>
        ))}
      </ul>
      <p className="mt-8">© 2025 MeAnime. Todos os direitos reservados.</p>
      <p className="mt-2">
        Feito por{" "}
        <a
          href="https://github.com/braiancalot"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline underline-offset-4"
        >
          braiancalot
        </a>
      </p>
    </footer>
  );
}
