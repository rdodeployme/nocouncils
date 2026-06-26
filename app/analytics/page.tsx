import { Activity, BarChart3, CheckCircle2, Clock, Gauge, LineChart, Star, TrendingUp } from "lucide-react";
import { PageShell } from "@/components/AppShell";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { MetricCard, Section, StatusBadge } from "@/components/ui";
import { cleanlinessScores, councils, reports } from "@/lib/data";

export default function AnalyticsPage() {
  const completed = reports.filter((report) => report.status === "Completed").length;
  const active = reports.length - completed;

  return (
    <PageShell>
      <Section>
        <div className="mb-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-black uppercase text-zinc-500">Civic intelligence</p>
            <h1 className="mt-2 text-5xl font-black tracking-normal">Analytics dashboard</h1>
            <p className="mt-4 text-zinc-600">Operational views for approvals, council response, cleanup time, hotspots, and community cleanliness scores.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricCard icon={BarChart3} label="Total reports" value={reports.length} />
            <MetricCard icon={Activity} label="Active reports" value={active} />
            <MetricCard icon={CheckCircle2} label="Completed" value={completed} />
            <MetricCard icon={Clock} label="Avg cleanup time" value="3.9d" />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="panel p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="label">Monthly performance trend</p>
                <h2 className="mt-2 text-2xl font-black">Approved reports to resolved outcomes</h2>
              </div>
              <TrendingUp className="h-6 w-6 text-junk-black" />
            </div>
            <div className="mt-6 grid h-72 grid-cols-6 items-end gap-3">
              {[42, 54, 61, 72, 86, 94].map((value, index) => (
                <div key={value} className="flex h-full flex-col justify-end gap-2">
                  <div className="rounded-t-md bg-junk-green transition hover:bg-junk-black" style={{ height: `${value}%` }} />
                  <span className="text-center text-xs font-black text-zinc-500">M{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
          <MapPlaceholder compact />
        </div>
      </Section>
      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="panel p-5">
            <div className="flex items-center gap-3">
              <LineChart className="h-6 w-6" />
              <h2 className="text-2xl font-black">Community Cleanliness Score</h2>
            </div>
            <p className="mt-3 text-sm text-zinc-600">A suburb-level civic signal combining report frequency, resolved reports, cleanup speed, and resident feedback.</p>
            <div className="mt-5 space-y-3">
              {cleanlinessScores.map((score) => (
                <div key={score.suburb} className="rounded-md border border-zinc-200 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-black">{score.suburb}</p>
                      <p className="mt-1 text-sm text-zinc-600">{score.reportsResolved}/{score.reportsSubmitted} resolved - {score.averageCleanupDays}d avg cleanup</p>
                    </div>
                    <StatusBadge tone={score.status === "Excellent" ? "green" : score.status === "Needs Attention" ? "amber" : "neutral"}>{score.status}</StatusBadge>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-zinc-200">
                    <div className="h-2 rounded-full bg-junk-green" style={{ width: `${score.score}%` }} />
                  </div>
                  <p className="mt-2 text-right text-sm font-black">{score.score}/100</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard icon={Gauge} label="Avg response time" value="23h" detail="Across seeded councils" />
              <MetricCard icon={Star} label="Avg resident rating" value="4.1/5" detail="Completed reports" />
            </div>
            <div className="panel p-5">
              <p className="label">Council performance matrix</p>
              <div className="mt-4 space-y-3">
                {councils.slice(0, 6).map((council) => (
                  <div key={council.id} className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-md bg-junk-light p-3">
                    <div>
                      <p className="font-black">{council.name}</p>
                      <p className="mt-1 text-sm text-zinc-600">{council.reportsResolved} resolved - {council.averageCleanupDays}d cleanup</p>
                    </div>
                    <span className="text-xl font-black">{council.communityRating}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
