import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { drawAnime } from "@/lib/draw";
import { findStreamingService } from "@/lib/streaming-services";

export async function GET(request: NextRequest) {
  const service = findStreamingService(
    request.nextUrl.searchParams.get("streaming"),
  );
  const drawn = await drawAnime(service?.tmdbId ?? null);
  if (!drawn) redirect("/");

  const query = service ? `?streaming=${service.slug}` : "";
  redirect(`/${drawn.kind}/${drawn.id}${query}`);
}
