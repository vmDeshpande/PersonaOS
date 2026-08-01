import { PlaceholderPanel } from "@/components/common/placeholder-panel";
import { PageShell } from "@/components/layout/page-shell";

export default function LoginPage() {
  return (
    <PageShell>
      <PlaceholderPanel
        title="Login"
        description="Authentication UI placeholder. TODO: Connect Better Auth sessions and form validation."
      />
    </PageShell>
  );
}
