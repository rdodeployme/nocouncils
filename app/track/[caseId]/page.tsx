import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/AppShell";
import { RatingForm } from "@/components/RatingForm";
import { ReportTimeline } from "@/components/ReportTimeline";
import { MetricCard, Section, StatusBadge } from "@/components/ui";
import { reports } from "@/lib/data";
import { councilForReport, getReportById, statusTone } from "@/lib/report-utils";
import { Clock, MapPin, PackageCheck } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return reports.map((report) => ({ caseId: report.id }));
}

export default async function TrackPage({ params }: { params: Promise<{ caseId: string }> }) {
  const { caseId } = await params;
  const report = getReportById(caseId);
  if (!report) notFound();
  const council = councilForReport(report);
  const completed = report.status === "Completed";

  return (
    <PageShell>
      <Section>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <StatusBadge tone={report.status === "Completed" ? "green" : report.status === "Rejected" ? "dark" : "neutral"}>{report.status}</StatusBadge>
            <h1 className="mt-4 text-4xl font-black tracking-normal sm:text-5xl">{report.id}</h1>
            <p className="mt-4 text-lg text-zinc-600">{report.address}, {report.suburb} {report.postcode}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <MetricCard icon={MapPin} label="Council" value={council.name} detail="Matched from report location" />
              <MetricCard icon={Clock} label="Updated" value={new Date(report.updatedAt).toLocaleDateString("en-AU")} detail="Latest workflow activity" />
              <MetricCard icon={PackageCheck} label="Waste type" value={report.wasteType} detail={report.approximateSize} />
            </div>
            <div className="mt-6 panel p-5">
              <p className="label">Public report summary</p>
              <p className="mt-3 text-zinc-700">{report.notes}</p>
              <p className="mt-4">
                <span className={`rounded-full px-3 py-1 text-xs font-black uppercase ${statusTone(report.status)}`}>{report.status}</span>
              </p>
              <Link href={`/councils/${council.slug}`} className="mt-5 inline-block font-black underline decoration-junk-green decoration-2 underline-offset-4">
                View {council.name} profile
              </Link>
            </div>
            {completed ? <div className="mt-6"><RatingForm /></div> : null}
          </div>
          <ReportTimeline report={report} />
        </div>
      </Section>
    </PageShell>
  );
}
