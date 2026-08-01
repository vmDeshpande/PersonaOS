import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@personaos/ui/button";

export default function LandingPage() {
  return (
    <PageShell>
      <section className="grid min-h-[70vh] content-center gap-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-primary">Personal Growth Operating System</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-normal text-slate-950">PersonaOS</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            A structured foundation for identity-aware growth, memory, planning, reflection, and curation.
          </p>
        </div>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/onboarding">Start onboarding</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/dashboard">Open dashboard</Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
