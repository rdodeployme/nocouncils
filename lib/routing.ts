import { councils } from "./data";
import { Council, ReportSubmission } from "./types";

export type RoutingResult = {
  council: Council;
  method: "gps" | "suburb" | "postcode" | "fallback";
  confidence: number;
};

export function findCouncilForReport(report: Pick<ReportSubmission, "postcode" | "suburb">): RoutingResult {
  const suburbMatch = councils.find((council) =>
    council.suburbs.some((suburb) => suburb.toLowerCase() === report.suburb.trim().toLowerCase())
  );

  if (suburbMatch) {
    return { council: suburbMatch, method: "suburb", confidence: 0.92 };
  }

  const postcodeMatch = councils.find((council) => council.postcodes.includes(report.postcode.trim()));

  if (postcodeMatch) {
    return { council: postcodeMatch, method: "postcode", confidence: 0.84 };
  }

  return { council: councils[0], method: "fallback", confidence: 0.42 };
}

export function describeRoutingPriority() {
  return [
    "GPS coordinates can be matched to council boundaries when GIS data is connected.",
    "Address and suburb matching handles common reports with incomplete coordinates.",
    "Postcode matching provides the proof-of-concept routing baseline."
  ];
}
