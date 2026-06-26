"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Check, LocateFixed, Send } from "lucide-react";
import { councils, wasteTypes } from "@/lib/data";
import { createMockReportFromSubmission } from "@/lib/report-utils";
import { findCouncilForReport } from "@/lib/routing";
import { ReportSubmission, WasteType } from "@/lib/types";

const initialForm: ReportSubmission = {
  postcode: "",
  suburb: "",
  address: "",
  locationDescription: "",
  wasteType: "Furniture",
  approximateSize: "1 ute load",
  notes: "",
  residentName: "",
  residentEmail: "",
  residentPhone: "",
  photoName: ""
};

const sizes = ["Single item", "1 ute load", "2 cubic metres", "Small van load", "Large pile", "Hazardous or heavy"];

export function ReportForm() {
  const [form, setForm] = useState<ReportSubmission>(initialForm);
  const [photoSelected, setPhotoSelected] = useState(false);
  const router = useRouter();

  const routing = useMemo(() => {
    if (!form.postcode && !form.suburb) return null;
    return findCouncilForReport(form);
  }, [form]);

  const completion = useMemo(() => {
    const required = [photoSelected, form.postcode, form.suburb, form.address, form.wasteType, form.residentName, form.residentEmail].filter(Boolean).length;
    return Math.round((required / 7) * 100);
  }, [form, photoSelected]);

  function update<K extends keyof ReportSubmission>(key: K, value: ReportSubmission[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const report = createMockReportFromSubmission({
      ...form,
      photoName: form.photoName || "mobile-upload.jpg"
    });
    localStorage.setItem("council-collect-latest-report", JSON.stringify(report));
    router.push(`/report/confirmation?caseId=${encodeURIComponent(report.id)}`);
  }

  return (
    <form onSubmit={submit} className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <div className="panel overflow-hidden">
          <div className="bg-junk-black p-4 text-white">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-junk-green">Step 1</p>
                <h2 className="text-2xl font-black">Add a photo first</h2>
              </div>
              <Camera className="h-7 w-7 text-junk-green" />
            </div>
            <div className="mt-4 h-2 rounded-full bg-zinc-800">
              <div className="h-2 rounded-full bg-junk-green transition-all" style={{ width: `${completion}%` }} />
            </div>
          </div>
          <label className="block cursor-pointer p-4">
            <input
              className="sr-only"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(event) => {
                const file = event.target.files?.[0];
                setPhotoSelected(Boolean(file));
                update("photoName", file?.name || "");
              }}
            />
            <span className="flex min-h-32 items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 bg-junk-light text-center transition hover:border-junk-black">
              <span>
                <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-junk-green text-junk-black">
                  {photoSelected ? <Check className="h-6 w-6" /> : <Camera className="h-6 w-6" />}
                </span>
                <span className="block text-lg font-black">{photoSelected ? "Photo ready" : "Tap to take or upload photo"}</span>
                <span className="mt-1 block text-sm text-zinc-600">{form.photoName || "Camera-friendly upload for mobile reporting"}</span>
              </span>
            </span>
          </label>
        </div>

        <div className="panel p-4">
          <p className="label">Location</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input className="input" placeholder="Postcode" inputMode="numeric" required value={form.postcode} onChange={(e) => update("postcode", e.target.value)} />
            <input className="input" placeholder="Suburb" required value={form.suburb} onChange={(e) => update("suburb", e.target.value)} />
          </div>
          <input className="input mt-3" placeholder="Address or nearest landmark" required value={form.address} onChange={(e) => update("address", e.target.value)} />
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            <input
              className="input"
              placeholder="Location details, e.g. beside laneway gate"
              value={form.locationDescription}
              onChange={(e) => update("locationDescription", e.target.value)}
            />
            <button type="button" className="btn-secondary">
              <LocateFixed className="h-4 w-4" />
              Pin
            </button>
          </div>
        </div>

        <div className="panel p-4">
          <p className="label">Dumped material</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {wasteTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => update("wasteType", type as WasteType)}
                className={`min-h-12 rounded-md border px-3 py-2 text-sm font-black transition ${
                  form.wasteType === type ? "border-junk-black bg-junk-green text-junk-black" : "border-zinc-300 bg-white hover:border-junk-black"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <select className="input mt-3" value={form.approximateSize} onChange={(e) => update("approximateSize", e.target.value)}>
            {sizes.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
          <textarea className="input mt-3 min-h-28" placeholder="Notes for reviewer and council" value={form.notes} onChange={(e) => update("notes", e.target.value)} />
        </div>

        <div className="panel p-4">
          <p className="label">Contact for tracking</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <input className="input" placeholder="Name" required value={form.residentName} onChange={(e) => update("residentName", e.target.value)} />
            <input className="input" placeholder="Email" type="email" required value={form.residentEmail} onChange={(e) => update("residentEmail", e.target.value)} />
            <input className="input" placeholder="Phone" inputMode="tel" value={form.residentPhone} onChange={(e) => update("residentPhone", e.target.value)} />
          </div>
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="dark-panel p-5">
          <p className="text-xs font-black uppercase text-junk-green">Routing preview</p>
          <h3 className="mt-2 text-2xl font-black">{routing?.council.name || "Enter postcode"}</h3>
          <p className="mt-3 text-sm text-zinc-300">
            {routing ? `Matched by ${routing.method} with ${Math.round(routing.confidence * 100)}% confidence.` : "Council matching starts as soon as location details are entered."}
          </p>
          {routing?.council.requires_purchase_order ? (
            <div className="mt-4 rounded-md border border-junk-green bg-junk-green/10 p-3 text-sm font-bold text-white">
              This council may require a purchase order before collection is booked. Confirm before sending.
            </div>
          ) : null}
        </div>
        <div className="panel p-5">
          <p className="text-xs font-black uppercase text-zinc-500">Available councils</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {councils.slice(0, 8).map((council) => (
              <span key={council.id} className="rounded-full bg-junk-light px-3 py-1 text-xs font-bold">
                {council.suburbs[0]}
              </span>
            ))}
          </div>
          <button type="submit" className="btn-primary mt-5 w-full">
            <Send className="h-4 w-4" />
            Submit Report
          </button>
        </div>
      </aside>
    </form>
  );
}
