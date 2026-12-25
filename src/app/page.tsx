import { Suspense } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Suggester } from "@/components/Suggester";
import { animeOptions } from "@/lib/animes";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex min-h-197 flex-1 flex-col items-center justify-center gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-[64px] leading-[1.1] font-bold">
            Não sabe qual anime assistir?
          </h1>
          <p className="text-2xl font-medium">
            Clique no botão e receba uma sugestão de anime totalmente aleatória.
          </p>
        </div>
        <Suspense>
          <Suggester options={animeOptions} variant="home" />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
