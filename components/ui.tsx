import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

export function Section({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={`mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16 ${className}`}>{children}</section>;
}

export function Eyebrow({ children, invert = false }: { children: React.ReactNode; invert?: boolean }) {
  return (
    <p className={`mb-3 text-xs font-black uppercase tracking-normal ${invert ? "text-junk-green" : "text-zinc-600"}`}>
      {children}
    </p>
  );
}

export function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  dark = false
}: {
  label: string;
  value: string | number;
  detail?: string;
  icon?: LucideIcon;
  dark?: boolean;
}) {
  return (
    <div className={dark ? "dark-panel p-5" : "panel p-5"}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-xs font-black uppercase tracking-normal ${dark ? "text-zinc-400" : "text-zinc-500"}`}>{label}</p>
          <p className="mt-2 text-3xl font-black tracking-normal">{value}</p>
        </div>
        {Icon ? (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-junk-green text-junk-black">
            <Icon className="h-5 w-5" />
          </span>
        ) : null}
      </div>
      {detail ? <p className={`mt-3 text-sm ${dark ? "text-zinc-300" : "text-zinc-600"}`}>{detail}</p> : null}
    </div>
  );
}

export function StatusBadge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "green" | "dark" | "amber" | "blue" | "neutral" }) {
  const tones = {
    green: "bg-junk-green text-junk-black",
    dark: "bg-junk-black text-white",
    amber: "bg-amber-100 text-amber-950",
    blue: "bg-sky-100 text-sky-950",
    neutral: "bg-zinc-200 text-zinc-900"
  };
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black uppercase tracking-normal ${tones[tone]}`}>{children}</span>;
}

export function LinkArrow({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-sm font-black uppercase tracking-normal text-junk-black">
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </Link>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center">
      <p className="text-lg font-black">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">{body}</p>
    </div>
  );
}
