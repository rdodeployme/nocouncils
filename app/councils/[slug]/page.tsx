import { notFound } from "next/navigation";
import { BarChart3, CheckCircle2, Clock, MessageSquare, Star, Timer } from "lucide-react";
import { PageShell } from "@/components/AppShell";
import { MetricCard, Section, StatusBadge } from "@/components/ui";
import { cleanlinessScores, councils, reports } from "@/lib/data";
import { getCouncilBySlug } from "@/lib/report-utils";

export function generateStaticParams() {
  return councils.map((council) => ({ slug: council.slug }));
}

export default async function CouncilProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const council = getCouncilBySlug(slug);
  if (!council) notFound();
  const councilReports = reports.filter((report) => report.councilId === council.id);
  const topSuburbs = council.suburbs.slice(0, 4);
  const commonWaste = Array.from(new Set(councilReports.map((report) => report.wasteType).concat(["Furniture", "Mattress", "Household rubbish"]))).slice(0, 4);

  return (
    <PageShell>
      <section className="bg-junk-black text-white">
        <Section>
          <StatusBadge tone={council.statusBadge === "Top Rated" ? "green" : "neutral"}>{council.statusBadge}</StatusBadge>
          <h1 className="mt-4 text-5xl font-black tracking-normal">{council.name}</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">Operational profile for illegal dumping response performance, community feedback, active reports, and cleanup outcomes.</p>
        </Section>
      </section>
      <Section>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          <MetricCard icon={Star} label="Rating" value={`${council.communityRating}/5`} />
          <MetricCard icon={BarChart3} label="Received" value={council.reportsReceived} />
          <MetricCard icon={CheckCircle2} label="Resolved" value={council.reportsResolved} />
          <MetricCard icon={Clock} label="Response" value={`${council.averageResponseHours}h`} />
          <MetricCard icon={Timer} label="Cleanup" value={`${council.averageCleanupDays}d`} />
          <MetricCard icon={MessageSquare} label="Active" value={council.activeReports} />
        </div>
      </Section>
      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="panel p-5">
            <p className="label">Monthly performance trend</p>
            <div className="mt-6 flex h-44 items-end gap-2">
              {council.trend.map((value, index) => (
                <div key={`${value}-${index}`} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t-md bg-junk-green" style={{ height: `${value}%` }} />
                  <span className="text-xs font-bold text-zinc-500">M{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="panel p-5">
            <p className="label">Most common waste types</p>
            <div className="mt-4 space-y-3">
              {commonWaste.map((type) => (
                <div key={type} className="flex items-center justify-between rounded-md bg-junk-light p-3">
                  <span className="font-black">{type}</span>
                  <span className="text-sm font-bold text-zinc-600">{Math.floor(Math.random() * 20) + 12} reports</span>
                </div>
              ))}
            </div>
          </div>
          <div className="panel p-5">
            <p className="label">Top reported suburbs</p>
            <div className="mt-4 space-y-3">
              {topSuburbs.map((suburb) => {
                const cleanliness = cleanlinessScores.find((score) => score.suburb === suburb);
                return (
                  <div key={suburb} className="rounded-md border border-zinc-200 p-3">
                    <p className="font-black">{suburb}</p>
                    <p className="mt-1 text-sm text-zinc-600">{cleanliness ? `${cleanliness.score}/100 cleanliness score` : "Emerging data"}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>
      <Section className="pt-0 pb-28 lg:pb-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="panel p-5">
            <p className="label">Community comments</p>
            <div className="mt-4 space-y-3">
              {council.comments.map((comment) => (
                <blockquote key={comment} className="rounded-md bg-junk-light p-4 text-sm font-semibold text-zinc-700">
                  "{comment}"
                </blockquote>
              ))}
            </div>
          </div>
          <div className="panel p-5">
            <p className="label">Active and completed reports</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <MetricCard label="Active reports" value={council.activeReports} />
              <MetricCard label="Completed reports" value={council.completedReports} />
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
