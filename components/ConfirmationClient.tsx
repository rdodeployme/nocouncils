"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, ExternalLink } from "lucide-react";
import { DumpingReport } from "@/lib/types";

export function ConfirmationClient() {
  const searchParams = useSearchParams();
  const caseId = searchParams.get("caseId") || "CC-2026-004581";
  const [report, setReport] = useState<DumpingReport | null>(null);
  const trackingPath = `/track/session?caseId=${encodeURIComponent(caseId)}`;

  useEffect(() => {
    const stored = localStorage.getItem("council-collect-latest-report");
    if (stored) setReport(JSON.parse(stored) as DumpingReport);
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="panel overflow-hidden">
        <div className="bg-junk-black p-6 text-white">
          <CheckCircle2 className="h-12 w-12 text-junk-green" />
          <h1 className="mt-5 text-4xl font-black">Report submitted</h1>
          <p className="mt-3 text-zinc-300">Your report is now Pending Review. Council Collect will route it to the matched council after approval.</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-black uppercase text-zinc-500">Case ID</p>
          <p className="mt-2 text-3xl font-black">{caseId}</p>
          <div className="mt-6 rounded-lg bg-junk-light p-4">
            <p className="text-sm font-black">Tracking link</p>
            <p className="mt-1 break-all text-sm text-zinc-700">{trackingPath}</p>
          </div>
          {report ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-zinc-200 p-4">
                <p className="label">Location</p>
                <p className="mt-2 font-black">{report.suburb} {report.postcode}</p>
              </div>
              <div className="rounded-md border border-zinc-200 p-4">
                <p className="label">Waste type</p>
                <p className="mt-2 font-black">{report.wasteType}</p>
              </div>
            </div>
          ) : null}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button className="btn-secondary" type="button" onClick={() => navigator.clipboard.writeText(`${window.location.origin}${trackingPath}`)}>
              <Copy className="h-4 w-4" />
              Copy Link
            </button>
            <Link href={trackingPath} className="btn-primary">
              <ExternalLink className="h-4 w-4" />
              Track Report
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
