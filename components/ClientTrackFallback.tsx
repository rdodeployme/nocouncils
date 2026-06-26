"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertCircle, Clock, MapPin, PackageCheck } from "lucide-react";
import { DumpingReport } from "@/lib/types";
import { councils } from "@/lib/data";
import { ReportTimeline } from "./ReportTimeline";
import { MetricCard } from "./ui";

export function ClientTrackFallback({ caseId }: { caseId: string }) {
  const [report, setReport] = useState<DumpingReport | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage?.getItem("council-collect-latest-report");
      if (stored) {
        const parsed = JSON.parse(stored) as DumpingReport;
        if (parsed.id.toLowerCase() === caseId.toLowerCase()) {
          setReport(parsed);
        }
      }
    } finally {
      setLoaded(true);
    }
  }, [caseId]);

  if (!loaded) {
    return <div className="panel p-6">Loading tracking details...</div>;
  }

  if (!report) {
    return (
      <div className="panel p-6">
        <AlertCircle className="h-10 w-10 text-junk-black" />
        <h1 className="mt-4 text-3xl font-black">Report not found</h1>
        <p className="mt-3 text-zinc-600">This case ID is not in the seeded reports or current browser session.</p>
        <Link href="/report" className="btn-primary mt-6">Submit a Report</Link>
      </div>
    );
  }

  const council = councils.find((item) => item.id === report.councilId) || councils[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <span className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-black uppercase text-zinc-900">{report.status}</span>
        <h1 className="mt-4 text-4xl font-black tracking-normal sm:text-5xl">{report.id}</h1>
        <p className="mt-4 text-lg text-zinc-600">{report.address}, {report.suburb} {report.postcode}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <MetricCard icon={MapPin} label="Council" value={council.name} detail="Matched from report location" />
          <MetricCard icon={Clock} label="Updated" value={new Date(report.updatedAt).toLocaleDateString("en-AU")} detail="Latest workflow activity" />
          <MetricCard icon={PackageCheck} label="Waste type" value={report.wasteType} detail={report.approximateSize} />
        </div>
        <div className="mt-6 panel p-5">
          <p className="label">Public report summary</p>
          <p className="mt-3 text-zinc-700">{report.notes || "Resident report is awaiting review."}</p>
          <Link href={`/councils/${council.slug}`} className="mt-5 inline-block font-black underline decoration-junk-green decoration-2 underline-offset-4">
            View {council.name} profile
          </Link>
        </div>
      </div>
      <ReportTimeline report={report} />
    </div>
  );
}
