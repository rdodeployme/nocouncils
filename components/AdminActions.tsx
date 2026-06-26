"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ClipboardEdit, Mail, PackageCheck, Send, XCircle } from "lucide-react";
import { generateCouncilEmail } from "@/lib/email";
import { Council, DumpingReport, ReportStatus } from "@/lib/types";

const actions: { label: string; status?: ReportStatus; icon: typeof CheckCircle2 }[] = [
  { label: "Approve report", status: "Approved", icon: CheckCircle2 },
  { label: "Reject report", status: "Rejected", icon: XCircle },
  { label: "Edit report", icon: ClipboardEdit },
  { label: "Match to council", icon: PackageCheck },
  { label: "Send email to council", status: "Sent to Council", icon: Send },
  { label: "Mark council accepted", status: "Council Accepted", icon: CheckCircle2 },
  { label: "Mark cleanup scheduled", status: "Scheduled", icon: PackageCheck },
  { label: "Mark completed", status: "Completed", icon: CheckCircle2 },
  { label: "Trigger resident rating request", icon: Mail }
];

export function AdminActions({ report, council }: { report: DumpingReport; council: Council }) {
  const [status, setStatus] = useState<ReportStatus>(report.status);
  const [poNumber, setPoNumber] = useState(report.purchase_order_number || "");
  const [notes, setNotes] = useState(report.internalNotes.join("\n"));
  const email = useMemo(() => generateCouncilEmail({ ...report, status, purchase_order_number: poNumber }, council), [report, council, status, poNumber]);

  return (
    <div className="space-y-5">
      {council.requires_purchase_order ? (
        <div className="rounded-lg border border-junk-green bg-junk-green/15 p-4">
          <p className="font-black">This council may require a purchase order before collection is booked. Confirm before sending.</p>
          <p className="mt-2 text-sm text-zinc-700">{council.purchase_order_notes}</p>
        </div>
      ) : null}

      <div className="panel p-5">
        <p className="label">Admin workflow</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => action.status && setStatus(action.status)}
              className="focus-ring flex min-h-12 items-center gap-3 rounded-md border border-zinc-200 bg-white px-3 py-2 text-left text-sm font-black transition hover:border-junk-black hover:bg-junk-light"
            >
              <action.icon className="h-4 w-4" />
              {action.label}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-md bg-junk-black p-4 text-white">
          <p className="text-xs font-black uppercase text-junk-green">Current admin state</p>
          <p className="mt-1 text-2xl font-black">{status}</p>
        </div>
      </div>

      <div className="panel p-5">
        <p className="label">Purchase order handling</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input className="input" placeholder="Purchase order number" value={poNumber} onChange={(e) => setPoNumber(e.target.value)} />
          <select className="input" defaultValue={report.purchase_order_status}>
            <option>Not required</option>
            <option>Required</option>
            <option>Pending</option>
            <option>Supplied</option>
            <option>Confirmed</option>
          </select>
        </div>
        <textarea className="input mt-3 min-h-24" placeholder="Purchase order notes" defaultValue={report.purchase_order_notes || council.purchase_order_notes} />
      </div>

      <div className="panel p-5">
        <p className="label">Internal notes</p>
        <textarea className="input mt-3 min-h-32" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>

      <div className="panel p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="label">Mock council email</p>
            <h2 className="mt-2 text-2xl font-black">Generated approval email</h2>
          </div>
          <span className="rounded-full bg-junk-green px-3 py-1 text-xs font-black uppercase">Mock send</span>
        </div>
        <div className="mt-4 rounded-md bg-junk-light p-4">
          <p className="text-sm"><strong>To:</strong> {email.to}</p>
          <p className="mt-2 text-sm"><strong>Subject:</strong> {email.subject}</p>
          <pre className="mt-4 whitespace-pre-wrap rounded-md bg-white p-4 text-sm leading-6 text-zinc-800">{email.body}</pre>
        </div>
      </div>
    </div>
  );
}
