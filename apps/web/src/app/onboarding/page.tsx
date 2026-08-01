import { PlaceholderPanel } from "@/components/common/placeholder-panel";
import { PageShell } from "@/components/layout/page-shell";

export default function OnboardingPage() {
  return (
    <PageShell>
      <PlaceholderPanel
        title="Onboarding"
        description="Identity, goals, habits, skills, interests, and aspirations intake placeholder."
      />
    </PageShell>
  );
}
