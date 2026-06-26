import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, ClipboardCheck, MapPin, Send, ShieldCheck, Sparkles, Timer, Trophy, UploadCloud, Users } from "lucide-react";
import { PageShell } from "@/components/AppShell";
import { LeaderboardPreview } from "@/components/LeaderboardTable";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { Eyebrow, LinkArrow, MetricCard, Section, StatusBadge } from "@/components/ui";
import { cleanlinessScores, reports } from "@/lib/data";
import { councilForReport, statusTone } from "@/lib/report-utils";

const howItWorks = [
  { title: "Take a photo", icon: Camera },
  { title: "Enter postcode or location", icon: MapPin },
  { title: "Submit report", icon: UploadCloud },
  { title: "Report is reviewed", icon: ClipboardCheck },
  { title: "Council is notified", icon: Send },
  { title: "Cleanup is tracked", icon: CheckCircle2 }
];

export default function HomePage() {
  const completed = reports.filter((report) => report.status === "Completed").length;
  const resolvedTonnes = 18.4;

  return (
    <PageShell>
      <section className="bg-junk-black text-white">
        <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="animate-rise">
            <Eyebrow invert>Council Collect by JUNK</Eyebrow>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.94] tracking-normal sm:text-6xl lg:text-7xl">
              Report dumped rubbish. Track the cleanup. Hold councils accountable.
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold leading-8 text-zinc-300">
              Council Collect helps residents report illegal dumping and tracks how quickly councils respond.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/report" className="btn-primary">
                Report Illegal Dumping
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/leaderboard" className="btn-secondary border-zinc-700 bg-transparent text-white hover:border-white hover:bg-white hover:text-junk-black">
                View Council Leaderboard
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4 shadow-lift">
            <div className="rounded-lg bg-white p-4 text-junk-black">
              <p className="label">Postcode quick start</p>
              <div className="mt-3 flex gap-2">
                <input className="input" placeholder="Enter postcode" defaultValue="3066" inputMode="numeric" />
                <Link href="/report" className="btn-primary px-4">
                  Go
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <MetricCard label="Reports tracked" value="1,721" detail="Across seeded Melbourne councils" />
                <MetricCard label="Avg approval" value="1.8h" detail="Internal review benchmark" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-md bg-junk-green p-3 text-junk-black">
                <p className="text-2xl font-black">{completed}</p>
                <p className="text-xs font-black uppercase">Completed</p>
              </div>
              <div className="rounded-md bg-white p-3 text-junk-black">
                <p className="text-2xl font-black">{resolvedTonnes}t</p>
                <p className="text-xs font-black uppercase">Waste routed</p>
              </div>
              <div className="rounded-md bg-zinc-900 p-3">
                <p className="text-2xl font-black">10</p>
                <p className="text-xs font-black uppercase text-zinc-300">Councils</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <Eyebrow>How it works</Eyebrow>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {howItWorks.map((step, index) => (
            <div key={step.title} className="panel p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-junk-green text-junk-black">
                <step.icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-black uppercase text-zinc-500">0{index + 1}</p>
              <h3 className="mt-1 text-lg font-black">{step.title}</h3>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>Response leaderboard</Eyebrow>
            <h2 className="text-4xl font-black tracking-normal">Performance without the pile-on.</h2>
            <p className="mt-4 text-zinc-600">
              Public metrics use approved reports, cleanup outcomes, and community feedback so councils can see where operations are working.
            </p>
            <div className="mt-6">
              <LinkArrow href="/leaderboard">View full leaderboard</LinkArrow>
            </div>
          </div>
          <LeaderboardPreview limit={5} />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <MapPlaceholder compact />
          <div className="panel p-5">
            <Eyebrow>Recent reports</Eyebrow>
            <div className="space-y-3">
              {reports.slice(0, 5).map((report) => (
                <Link key={report.id} href={`/track/${report.id}`} className="block rounded-md border border-zinc-200 p-3 transition hover:border-junk-black hover:bg-junk-light">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-black">{report.suburb} - {report.wasteType}</p>
                      <p className="mt-1 text-sm text-zinc-600">{councilForReport(report).name}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-black uppercase ${statusTone(report.status)}`}>{report.status}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <section className="bg-white">
        <Section>
          <div className="grid gap-4 md:grid-cols-4">
            <MetricCard icon={Users} label="Residents helped" value="4,820" detail="Mock community reach" />
            <MetricCard icon={ShieldCheck} label="Cleanliness score" value={`${cleanlinessScores[0].score}/100`} detail={`${cleanlinessScores[0].suburb} civic intelligence`} />
            <MetricCard icon={Timer} label="Avg cleanup" value="3.9d" detail="Across active seed councils" />
            <MetricCard icon={Trophy} label="Top rating" value="4.7/5" detail="City of Melbourne" />
          </div>
        </Section>
      </section>

      <Section className="pb-28 lg:pb-16">
        <div className="dark-panel overflow-hidden p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <StatusBadge tone="green">Civic intelligence ready</StatusBadge>
              <h2 className="mt-4 text-4xl font-black">Turn dumped rubbish into accountable operations data.</h2>
              <p className="mt-3 max-w-2xl text-zinc-300">A resident can lodge a report in under a minute. Admin can route it, approve it, and track the council response from one operational console.</p>
            </div>
            <Link href="/report" className="btn-primary">
              <Sparkles className="h-4 w-4" />
              Start a Report
            </Link>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
