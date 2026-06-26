import Link from "next/link";
import { BarChart3, Building2, LayoutDashboard, MapPinned, Trophy, UploadCloud } from "lucide-react";

const navItems = [
  { href: "/report", label: "Report", icon: UploadCloud },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/admin", label: "Admin", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings/mapping", label: "Mapping", icon: MapPinned }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-junk-green text-lg font-black text-junk-black">
            CC
          </span>
          <span>
            <span className="block text-base font-black leading-tight text-junk-black">Council Collect</span>
            <span className="block text-[11px] font-bold uppercase text-zinc-500">by JUNK</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-bold text-zinc-700 transition hover:bg-junk-light hover:text-junk-black"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/report" className="btn-primary hidden sm:inline-flex">
          <UploadCloud className="h-4 w-4" />
          Report
        </Link>
        <Building2 className="h-6 w-6 text-junk-black sm:hidden" />
      </div>
    </header>
  );
}

export function PageShell({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <main className={dark ? "bg-junk-black text-white" : "bg-junk-light text-junk-black"}>
      <Header />
      {children}
      <MobileNav />
    </main>
  );
}

function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white px-2 py-2 shadow-lift lg:hidden">
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="focus-ring flex min-h-12 flex-col items-center justify-center rounded-md text-[10px] font-black uppercase text-zinc-700 hover:bg-junk-light"
          >
            <item.icon className="mb-1 h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
