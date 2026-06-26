export type ReportStatus =
  | "Pending Review"
  | "Approved"
  | "Sent to Council"
  | "Council Accepted"
  | "Scheduled"
  | "Completed"
  | "Rejected";

export type WasteType =
  | "Furniture"
  | "Mattress"
  | "Building waste"
  | "Green waste"
  | "Household rubbish"
  | "Appliances"
  | "Hazardous items"
  | "Other";

export type CouncilBadge =
  | "Top Rated"
  | "Fast Responder"
  | "Improving"
  | "Needs Attention"
  | "Limited Data";

export type PurchaseOrderStatus =
  | "Not required"
  | "Required"
  | "Pending"
  | "Supplied"
  | "Confirmed";

export type Council = {
  id: string;
  slug: string;
  name: string;
  postcodes: string[];
  suburbs: string[];
  email: string;
  contactName: string;
  requires_purchase_order: boolean;
  purchase_order_notes: string;
  averageResponseHours: number;
  averageCleanupDays: number;
  communityRating: number;
  reportsReceived: number;
  reportsResolved: number;
  statusBadge: CouncilBadge;
  activeReports: number;
  completedReports: number;
  trend: number[];
  comments: string[];
};

export type DumpingReport = {
  id: string;
  postcode: string;
  suburb: string;
  address: string;
  locationDescription: string;
  latitude?: number;
  longitude?: number;
  photoUrls: string[];
  wasteType: WasteType;
  approximateSize: string;
  notes: string;
  residentName: string;
  residentEmail: string;
  residentPhone: string;
  councilId: string;
  status: ReportStatus;
  submittedAt: string;
  updatedAt: string;
  purchase_order_number?: string;
  purchase_order_status: PurchaseOrderStatus;
  purchase_order_notes?: string;
  internalNotes: string[];
  residentRating?: number;
  residentComment?: string;
};

export type CleanlinessScore = {
  suburb: string;
  score: number;
  status: "Excellent" | "Good" | "Improving" | "Needs Attention";
  reportsSubmitted: number;
  reportsResolved: number;
  averageCleanupDays: number;
};

export type ReportSubmission = {
  postcode: string;
  suburb: string;
  address: string;
  locationDescription: string;
  wasteType: WasteType;
  approximateSize: string;
  notes: string;
  residentName: string;
  residentEmail: string;
  residentPhone: string;
  photoName?: string;
};
