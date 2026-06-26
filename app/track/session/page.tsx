import { Suspense } from "react";
import { PageShell } from "@/components/AppShell";
import { SessionTrackClient } from "@/components/SessionTrackClient";
import { Section } from "@/components/ui";

export default function SessionTrackPage() {
  return (
    <PageShell>
      <Section>
        <Suspense fallback={<div className="panel p-6">Loading tracking details...</div>}>
          <SessionTrackClient />
        </Suspense>
      </Section>
    </PageShell>
  );
}
