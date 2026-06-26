import Link from "next/link";
import { CheckCircle2, Clock, FileWarning, Gauge, MailCheck, MapPinned, PackageCheck, XCircle } from "lucide-react";
import { PageShell } from "@/components/AppShell";
import { MetricCard, Section } from "@/components/ui";
import { councils, reports } from "@/lib/data";
import { councilForReport, statusTone } from "@/lib/report-utils";

export default function AdminDashboardPage() {
  const total = reports.length;
  const pending = reports.filter((report) => report.status === "Pending Review").length;
  const approved = reports.filter((report) => report.status === "Approved").length;
  const sent = reports.filter((report) => report.status === "Sent to Council").length;
  const completed = reports.filter((report) => report.status === "Completed").length;
  const rejected = reports.filter((report) => report.status === "Rejected").length;
  const activeSuburbs = [...new Set(reports.map((report) => report.suburb))].slice(0, 5);
  const highest = [...councils].sort((a, b) => b.communityRating - a.communityRating).slice(0, 3);

  return (
    <PageShell>
      <Section>
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-black uppercase text-zinc-500">Internal approval and routing</p>
            <h1 className="mt-2 text-5xl font-black tracking-normal">Admin dashboard</h1>
          </div>
          <Link href="/settings/mapping" className="btn-dark">
            <MapPinned className="h-4 w-4" />
            Council Mapping
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <MetricCard icon={Gauge} label="Total reports" value={total} />
          <MetricCard icon={FileWarning} label="Pending review" value={pending} />
          <MetricCard icon={CheckCircle2} label="Approved" value={approved} />
          <MetricCard icon={MailCheck} label="Sent to council" value={sent} />
          <MetricCard icon={PackageCheck} label="Completed" value={completed} />
          <MetricCard icon={XCircle} label="Rejected" value={rejected} />
          <MetricCard icon={Clock} label="Avg approval" value="1.8h" />
          <MetricCard icon={Clock} label="Avg response" value="23h" />
          <MetricCard icon={Clock} label="Avg cleanup" value="3.9d" />
          <MetricCard label="PO required" value={reports.filter((report) => report.purchase_order_status === "Required").length} />
        </div>
      </Section>
      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="panel overflow-hidden">
            <div className="border-b border-zinc-200 p-5">
              <p className="label">Reports table</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[840px] text-left text-sm">
                <thead className="bg-junk-black text-white">
                  <tr>
                    <th className="px-4 py-3">Case</th>
                    <th className="px-4 py-3">Suburb</th>
                    <th className="px-4 py-3">Waste</th>
                    <th className="px-4 py-3">Council</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {reports.map((report) => (
                    <tr key={report.id} className="hover:bg-junk-light">
                      <td className="px-4 py-4 font-black">{report.id}</td>
                      <td className="px-4 py-4">{report.suburb}</td>
                      <td className="px-4 py-4">{report.wasteType}</td>
                      <td className="px-4 py-4">{councilForReport(report).name}</td>
                      <td className="px-4 py-4"><span className={`rounded-full px-3 py-1 text-xs font-black uppercase ${statusTone(report.status)}`}>{report.status}</span></td>
                      <td className="px-4 py-4">
                        <Link className="font-black underline decoration-junk-green decoration-2 underline-offset-4" href={`/admin/reports/${report.id}`}>
                          View report
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="space-y-6">
            <div className="panel p-5">
              <p className="label">Most active suburbs</p>
              <div className="mt-4 space-y-3">
                {activeSuburbs.map((suburb, index) => (
                  <div key={suburb} className="flex items-center justify-between rounded-md bg-junk-light p-3">
                    <span className="font-black">{suburb}</span>
                    <span className="text-sm font-bold">{reports.length * 4 - index * 3} reports</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel p-5">
              <p className="label">Highest performing councils</p>
              <div className="mt-4 space-y-3">
                {highest.map((council) => (
                  <Link key={council.id} href={`/councils/${council.slug}`} className="block rounded-md border border-zinc-200 p-3 hover:border-junk-black">
                    <p className="font-black">{council.name}</p>
                    <p className="mt-1 text-sm text-zinc-600">{council.communityRating}/5 community rating</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
