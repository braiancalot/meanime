import { DrawForm } from "./draw-form";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-4xl font-bold">Não sabe qual anime assistir?</h1>
      <p className="text-lg text-neutral-600">
        Clique e receba uma sugestão que dá para assistir no Brasil.
      </p>
      <DrawForm buttonLabel="Sugerir um anime" />
    </main>
  );
}
