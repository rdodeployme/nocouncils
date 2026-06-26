import Link from "next/link";
import { councils } from "@/lib/data";
import { StatusBadge } from "./ui";

function badgeTone(badge: string) {
  if (badge === "Top Rated") return "green" as const;
  if (badge === "Fast Responder") return "blue" as const;
  if (badge === "Needs Attention") return "amber" as const;
  if (badge === "Limited Data") return "neutral" as const;
  return "dark" as const;
}

export function LeaderboardTable({ limit }: { limit?: number }) {
  const ranked = [...councils]
    .sort((a, b) => b.communityRating * 10 + b.reportsResolved - (a.communityRating * 10 + a.reportsResolved))
    .slice(0, limit);

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-junk-black text-white">
            <tr>
              <th className="px-4 py-4 font-black uppercase">Rank</th>
              <th className="px-4 py-4 font-black uppercase">Council</th>
              <th className="px-4 py-4 font-black uppercase">Avg response</th>
              <th className="px-4 py-4 font-black uppercase">Avg cleanup</th>
              <th className="px-4 py-4 font-black uppercase">Resolved</th>
              <th className="px-4 py-4 font-black uppercase">Rating</th>
              <th className="px-4 py-4 font-black uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {ranked.map((council, index) => (
              <tr key={council.id} className="transition hover:bg-junk-light">
                <td className="px-4 py-4 text-xl font-black">{index + 1}</td>
                <td className="px-4 py-4">
                  <Link href={`/councils/${council.slug}`} className="font-black underline decoration-junk-green decoration-2 underline-offset-4">
                    {council.name}
                  </Link>
                </td>
                <td className="px-4 py-4 font-bold">{council.averageResponseHours}h</td>
                <td className="px-4 py-4 font-bold">{council.averageCleanupDays} days</td>
                <td className="px-4 py-4 font-bold">{council.reportsResolved}</td>
                <td className="px-4 py-4 font-bold">{council.communityRating.toFixed(1)}/5</td>
                <td className="px-4 py-4">
                  <StatusBadge tone={badgeTone(council.statusBadge)}>{council.statusBadge}</StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function LeaderboardPreview({ limit = 5 }: { limit?: number }) {
  const ranked = [...councils]
    .sort((a, b) => b.communityRating * 10 + b.reportsResolved - (a.communityRating * 10 + a.reportsResolved))
    .slice(0, limit);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3 shadow-panel">
      <div className="mb-2 flex items-center justify-between px-1">
        <p className="text-xs font-black uppercase text-zinc-500">Top councils</p>
        <p className="text-xs font-black uppercase text-zinc-500">Rating</p>
      </div>
      <div className="space-y-2">
        {ranked.map((council, index) => (
          <Link
            key={council.id}
            href={`/councils/${council.slug}`}
            className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 rounded-md border border-zinc-200 bg-white p-3 transition hover:border-junk-black hover:bg-junk-light"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-junk-green text-base font-black text-junk-black">
              {index + 1}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-black text-junk-black">{council.name}</span>
              <span className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold text-zinc-600">
                <span>{council.averageResponseHours}h response</span>
                <span>{council.averageCleanupDays}d cleanup</span>
                <span>{council.reportsResolved} resolved</span>
              </span>
            </span>
            <span className="flex flex-col items-end justify-center gap-2">
              <span className="text-lg font-black text-junk-black">{council.communityRating.toFixed(1)}</span>
              <span className="hidden sm:inline-flex">
                <StatusBadge tone={badgeTone(council.statusBadge)}>{council.statusBadge}</StatusBadge>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
