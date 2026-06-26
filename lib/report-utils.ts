import { councils, reports } from "./data";
import { Council, DumpingReport, ReportStatus, ReportSubmission } from "./types";
import { findCouncilForReport } from "./routing";

export const trackingSteps = [
  "Submitted",
  "Under Review",
  "Approved",
  "Sent to Council",
  "Council Accepted",
  "Cleanup Scheduled",
  "Completed",
  "Rated by Resident"
] as const;

export function generateCaseId(sequence = reports.length + 4582) {
  return `CC-2026-${sequence.toString().padStart(6, "0")}`;
}

export function getCouncilById(id: string) {
  return councils.find((council) => council.id === id);
}

export function getCouncilBySlug(slug: string) {
  return councils.find((council) => council.slug === slug);
}

export function getReportById(id: string) {
  return reports.find((report) => report.id.toLowerCase() === id.toLowerCase());
}

export function createMockReportFromSubmission(submission: ReportSubmission): DumpingReport {
  const routing = findCouncilForReport(submission);
  return {
    id: generateCaseId(),
    postcode: submission.postcode,
    suburb: submission.suburb,
    address: submission.address,
    locationDescription: submission.locationDescription,
    photoUrls: submission.photoName ? [`/uploads/${submission.photoName}`] : ["/mock/submitted-photo.jpg"],
    wasteType: submission.wasteType,
    approximateSize: submission.approximateSize,
    notes: submission.notes,
    residentName: submission.residentName,
    residentEmail: submission.residentEmail,
    residentPhone: submission.residentPhone,
    councilId: routing.council.id,
    status: "Pending Review",
    submittedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    purchase_order_status: routing.council.requires_purchase_order ? "Required" : "Not required",
    purchase_order_notes: routing.council.purchase_order_notes,
    internalNotes: [`Auto-routed by ${routing.method} match at ${Math.round(routing.confidence * 100)}% confidence.`]
  };
}

export function statusToTrackingIndex(status: ReportStatus, hasRating = false) {
  const map: Record<ReportStatus, number> = {
    "Pending Review": 1,
    Approved: 2,
    "Sent to Council": 3,
    "Council Accepted": 4,
    Scheduled: 5,
    Completed: hasRating ? 7 : 6,
    Rejected: 1
  };
  return map[status];
}

export function calculateRating(answerOne: boolean, response: number, outcome: number) {
  const removalScore = answerOne ? 5 : 1;
  return Number(((removalScore + response + outcome) / 3).toFixed(1));
}

export function councilForReport(report: DumpingReport): Council {
  return getCouncilById(report.councilId) || councils[0];
}

export function statusTone(status: ReportStatus) {
  switch (status) {
    case "Completed":
      return "bg-junk-green text-junk-black";
    case "Rejected":
      return "bg-junk-black text-white";
    case "Pending Review":
      return "bg-zinc-200 text-zinc-900";
    case "Sent to Council":
      return "bg-sky-100 text-sky-900";
    case "Council Accepted":
    case "Scheduled":
      return "bg-amber-100 text-amber-950";
    default:
      return "bg-emerald-100 text-emerald-950";
  }
}
