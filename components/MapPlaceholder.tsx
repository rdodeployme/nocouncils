import { reports } from "@/lib/data";
import { DumpingReport } from "@/lib/types";

const pinTone: Record<DumpingReport["status"], string> = {
  Completed: "bg-junk-green",
  "Pending Review": "bg-zinc-400",
  Approved: "bg-amber-300",
  "Sent to Council": "bg-sky-500",
  "Council Accepted": "bg-sky-500",
  Scheduled: "bg-amber-300",
  Rejected: "bg-junk-black"
};

export function MapPlaceholder({ compact = false }: { compact?: boolean }) {
  const positions = [
    "left-[18%] top-[34%]",
    "left-[42%] top-[24%]",
    "left-[58%] top-[46%]",
    "left-[72%] top-[28%]",
    "left-[30%] top-[66%]",
    "left-[80%] top-[70%]"
  ];

  return (
    <div className={`relative overflow-hidden rounded-lg border border-zinc-200 bg-white ${compact ? "min-h-[260px]" : "min-h-[420px]"}`}>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#e9e9e9_1px,transparent_1px),linear-gradient(#e9e9e9_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="absolute inset-4 rounded-lg border-2 border-dashed border-zinc-300" />
      <div className="absolute left-0 top-1/3 h-8 w-full -rotate-6 bg-zinc-300/60" />
      <div className="absolute left-1/3 top-0 h-full w-10 rotate-12 bg-zinc-300/50" />
      <div className="absolute bottom-8 right-8 rounded-md bg-junk-black px-3 py-2 text-xs font-bold text-white shadow-lift">
        Mock civic hotspot map
      </div>
      {reports.map((report, index) => (
        <div
          key={report.id}
          className={`absolute ${positions[index % positions.length]} group`}
          title={`${report.suburb}: ${report.status}`}
        >
          <span className={`block h-4 w-4 rounded-full border-2 border-white shadow-lift ${pinTone[report.status]}`} />
          <span className="absolute left-5 top-0 hidden w-44 rounded-md bg-junk-black p-2 text-xs font-bold text-white shadow-lift group-hover:block">
            {report.suburb} - {report.wasteType}
          </span>
        </div>
      ))}
    </div>
  );
}
