import { PageShell } from "@/components/AppShell";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { Eyebrow, MetricCard, Section } from "@/components/ui";
import { councils } from "@/lib/data";
import { Award, Gauge, Star, TrendingUp } from "lucide-react";

export default function LeaderboardPage() {
  const mostResolved = [...councils].sort((a, b) => b.reportsResolved - a.reportsResolved)[0];
  const fastest = [...councils].sort((a, b) => a.averageResponseHours - b.averageResponseHours)[0];

  return (
    <PageShell>
      <Section>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Public accountability</Eyebrow>
            <h1 className="text-5xl font-black tracking-normal">Council Response Leaderboard</h1>
            <p className="mt-4 text-zinc-600">
              Council rankings are based on approved reports submitted through Council Collect, including response time, cleanup time, resolved reports, and community feedback. New councils may have limited data until more reports are submitted.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricCard icon={Gauge} label="Fastest response" value={fastest.name} detail={`${fastest.averageResponseHours} hour average`} />
            <MetricCard icon={Award} label="Most reports resolved" value={mostResolved.reportsResolved} detail={mostResolved.name} />
            <MetricCard icon={Star} label="Highest resident rating" value="4.7/5" detail="City of Melbourne" />
            <MetricCard icon={TrendingUp} label="Most improved" value="Merri-bek" detail="+15 score points over six months" />
          </div>
        </div>
      </Section>
      <Section className="pt-0 pb-28 lg:pb-16">
        <LeaderboardTable />
      </Section>
    </PageShell>
  );
}
