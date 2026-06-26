import { AlertTriangle, MapPinned, Route, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/AppShell";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { MetricCard, Section, StatusBadge } from "@/components/ui";
import { councils } from "@/lib/data";
import { describeRoutingPriority } from "@/lib/routing";

export default function MappingSettingsPage() {
  return (
    <PageShell>
      <Section>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-black uppercase text-zinc-500">Council routing</p>
            <h1 className="mt-2 text-5xl font-black tracking-normal">Mapping and settings</h1>
            <p className="mt-4 text-zinc-600">Postcode matching powers the proof of concept today. The data model is ready for GPS pins and GIS council boundary matching.</p>
            <div className="mt-6 space-y-3">
              {describeRoutingPriority().map((item, index) => (
                <div key={item} className="flex gap-3 rounded-md border border-zinc-200 bg-white p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-junk-green font-black">{index + 1}</span>
                  <p className="text-sm font-semibold text-zinc-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <MapPlaceholder compact />
        </div>
      </Section>
      <Section className="pt-0">
        <div className="grid gap-4 sm:grid-cols-3">
          <MetricCard icon={MapPinned} label="Mapped councils" value={councils.length} />
          <MetricCard icon={Route} label="Routing method" value="Postcode" detail="GPS and boundary matching ready to add" />
          <MetricCard icon={AlertTriangle} label="PO councils" value={councils.filter((council) => council.requires_purchase_order).length} />
        </div>
      </Section>
      <Section className="pt-0 pb-28 lg:pb-16">
        <div className="panel overflow-hidden">
          <div className="border-b border-zinc-200 p-5">
            <p className="label">Council mapping records</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="bg-junk-black text-white">
                <tr>
                  <th className="px-4 py-3">Council</th>
                  <th className="px-4 py-3">Postcodes</th>
                  <th className="px-4 py-3">Suburbs</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">PO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {councils.map((council) => (
                  <tr key={council.id} className="hover:bg-junk-light">
                    <td className="px-4 py-4 font-black">{council.name}</td>
                    <td className="px-4 py-4">{council.postcodes.join(", ")}</td>
                    <td className="px-4 py-4">{council.suburbs.slice(0, 4).join(", ")}</td>
                    <td className="px-4 py-4">{council.email}</td>
                    <td className="px-4 py-4">{council.contactName}</td>
                    <td className="px-4 py-4">
                      {council.requires_purchase_order ? <StatusBadge tone="amber">Required</StatusBadge> : <StatusBadge tone="green">No PO</StatusBadge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-6 panel p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-5 w-5 text-junk-black" />
            <div>
              <p className="font-black">Purchase orders are never generated or sent automatically.</p>
              <p className="mt-1 text-sm text-zinc-600">Admin users can record purchase order number, status, and notes before the council email is sent.</p>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
