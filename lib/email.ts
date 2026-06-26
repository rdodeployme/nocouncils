import { Council, DumpingReport } from "./types";

export type MockEmail = {
  to: string;
  subject: string;
  body: string;
  sentAt: string;
};

export function generateCouncilEmail(report: DumpingReport, council: Council): MockEmail {
  const subject = `Illegal Dumping Report - ${report.suburb} ${report.postcode} - ${report.id}`;
  const body = `Hello ${council.name},

A new illegal dumping report has been reviewed and approved for your area.

Case ID: ${report.id}

Location:
${report.address}
${report.locationDescription}

Postcode:
${report.postcode}

Suburb:
${report.suburb}

Waste type:
${report.wasteType}

Approximate size:
${report.approximateSize}

Resident notes:
${report.notes}

Photos:
${report.photoUrls.length ? report.photoUrls.join(", ") : "No photos supplied"}

Purchase order:
${report.purchase_order_number || "Not supplied"}

Please review and advise next steps.

Kind regards,
Council Collect`;

  return {
    to: council.email,
    subject,
    body,
    sentAt: new Date().toISOString()
  };
}

export function mockSendCouncilEmail(report: DumpingReport, council: Council): MockEmail {
  return generateCouncilEmail(report, council);
}
