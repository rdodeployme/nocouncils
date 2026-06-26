import { CheckCircle2, Circle, Clock } from "lucide-react";
import { DumpingReport } from "@/lib/types";
import { statusToTrackingIndex, trackingSteps } from "@/lib/report-utils";

export function ReportTimeline({ report }: { report: DumpingReport }) {
  const activeIndex = statusToTrackingIndex(report.status, Boolean(report.residentRating));

  return (
    <div className="panel p-5">
      <div className="space-y-4">
        {trackingSteps.map((step, index) => {
          const isDone = index <= activeIndex;
          const isCurrent = index === activeIndex;
          return (
            <div key={step} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                    isDone ? "border-junk-green bg-junk-green text-junk-black" : "border-zinc-300 bg-white text-zinc-400"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-5 w-5" /> : isCurrent ? <Clock className="h-5 w-5" /> : <Circle className="h-4 w-4" />}
                </span>
                {index < trackingSteps.length - 1 ? <span className={`h-8 w-px ${isDone ? "bg-junk-green" : "bg-zinc-200"}`} /> : null}
              </div>
              <div className="pb-5">
                <p className="font-black">{step}</p>
                <p className="mt-1 text-sm text-zinc-600">
                  {isCurrent ? "Current step" : isDone ? "Completed in workflow" : "Waiting for update"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
