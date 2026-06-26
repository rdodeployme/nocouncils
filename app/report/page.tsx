import { PageShell } from "@/components/AppShell";
import { ReportForm } from "@/components/ReportForm";
import { Eyebrow, Section } from "@/components/ui";

export default function ReportPage() {
  return (
    <PageShell>
      <Section>
        <div className="mb-8 max-w-3xl">
          <Eyebrow>Resident reporting</Eyebrow>
          <h1 className="text-4xl font-black tracking-normal sm:text-5xl">Report illegal dumping in under 60 seconds.</h1>
          <p className="mt-4 text-lg text-zinc-600">Large tap targets, camera upload first, postcode routing, and a clear review status for residents standing at the site.</p>
        </div>
        <ReportForm />
      </Section>
    </PageShell>
  );
}
