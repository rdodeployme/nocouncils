import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminActions } from "@/components/AdminActions";
import { PageShell } from "@/components/AppShell";
import { MetricCard, Section } from "@/components/ui";
import { reports } from "@/lib/data";
import { councilForReport, getReportById } from "@/lib/report-utils";
import { CalendarClock, MapPin, Package, UserRound } from "lucide-react";

export function generateStaticParams() {
  return reports.map((report) => ({ caseId: report.id }));
}

export default async function AdminReportDetailPage({ params }: { params: Promise<{ caseId: string }> }) {
  const { caseId } = await params;
  const report = getReportById(caseId);
  if (!report) notFound();
  const council = councilForReport(report);

  return (
    <PageShell>
      <Section>
        <Link href="/admin" className="font-black underline decoration-junk-green decoration-2 underline-offset-4">Back to admin</Link>
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <div className="dark-panel p-6">
              <p className="text-xs font-black uppercase text-junk-green">Report detail</p>
              <h1 className="mt-2 text-4xl font-black">{report.id}</h1>
              <p className="mt-3 text-zinc-300">{report.address}, {report.suburb} {report.postcode}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <MetricCard icon={MapPin} label="Council match" value={council.name} />
              <MetricCard icon={Package} label="Waste type" value={report.wasteType} />
              <MetricCard icon={CalendarClock} label="Submitted" value={new Date(report.submittedAt).toLocaleDateString("en-AU")} />
              <MetricCard icon={UserRound} label="Resident" value={report.residentName} />
            </div>
            <div className="panel p-5">
              <p className="label">Report notes</p>
              <p className="mt-3 text-zinc-700">{report.notes}</p>
              <p className="mt-4 text-sm text-zinc-600">{report.locationDescription}</p>
            </div>
          </div>
          <AdminActions report={report} council={council} />
        </div>
      </Section>
    </PageShell>
  );
}
