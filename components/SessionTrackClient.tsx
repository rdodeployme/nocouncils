"use client";

import { useSearchParams } from "next/navigation";
import { ClientTrackFallback } from "./ClientTrackFallback";

export function SessionTrackClient() {
  const searchParams = useSearchParams();
  const caseId = searchParams.get("caseId") || "CC-2026-004581";

  return <ClientTrackFallback caseId={caseId} />;
}
