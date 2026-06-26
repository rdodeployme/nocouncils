import { Suspense } from "react";
import { PageShell } from "@/components/AppShell";
import { ConfirmationClient } from "@/components/ConfirmationClient";

export default function ConfirmationPage() {
  return (
    <PageShell>
      <Suspense fallback={<div className="px-4 py-12">Loading confirmation...</div>}>
        <ConfirmationClient />
      </Suspense>
    </PageShell>
  );
}
