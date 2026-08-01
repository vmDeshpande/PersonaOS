"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { IdentityCard } from "@/components/dashboard/IdentityCard";
import { LoadingState } from "@/components/dashboard/LoadingState";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { ReflectionCard } from "@/components/dashboard/ReflectionCard";
import { ResourcesCard } from "@/components/dashboard/ResourcesCard";
import { RoadmapCard } from "@/components/dashboard/RoadmapCard";
import { analyzeIdentity } from "@/lib/api";
import type { IdentitySummary, ReflectionData, ResourcesData, RoadmapData } from "@/components/dashboard/types";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [identity, setIdentity] = useState<IdentitySummary | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  const [resources, setResources] = useState<ResourcesData | null>(null);
  const [reflection, setReflection] = useState<ReflectionData | null>(null);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }

    const bootstrapDashboard = async () => {
      try {
        const demoMessage = "I want to become an AI engineer in 12 months with a strong foundation in systems, math, and product thinking.";
        const data = await analyzeIdentity(demoMessage);
        setIdentity(data.identity ?? null);
        setRoadmap(data.roadmap ?? null);
        setResources(data.curatedResources ?? null);
      } catch (error) {
        console.error("Dashboard bootstrap failed", error);
      } finally {
        setLoading(false);
      }
    };

    void bootstrapDashboard();
  }, [router, user]);

  const completion = useMemo(() => {
    if (!identity && !roadmap) return 32;
    const base = identity ? 68 : 24;
    return roadmap ? 100 : base;
  }, [identity, roadmap]);

  const currentPhase = roadmap?.phases?.[0]?.title ?? "Foundation";
  const completedSteps = Math.max(0, Math.min(roadmap?.phases?.reduce((total, phase) => total + (phase.steps?.length ?? 0), 0) ?? 0, 3));
  const totalSteps = roadmap?.phases?.reduce((total, phase) => total + (phase.steps?.length ?? 0), 0) ?? 4;

  const handleOpenResource = (resource: { url?: string; title?: string; provider?: string; type?: string }) => {
    if (typeof window === "undefined") return;
    const searchQuery = encodeURIComponent(`${resource.title ?? ""} ${resource.provider ?? ""}`.trim());
    const type = (resource.type ?? "").toLowerCase();
    const target = type.includes("youtube") || type.includes("video")
      ? `https://www.youtube.com/results?search_query=${searchQuery}`
      : `https://www.google.com/search?q=${searchQuery}`;
    window.open(target, "_blank", "noopener,noreferrer");
  };

  const handleSubmitReflection = async () => {
    if (!draft.trim()) return;
    setSubmitting(true);
    try {
      const response = await fetch("http://localhost:4000/api/reflections/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("personaos_token") ?? ""}`,
        },
        body: JSON.stringify({ reflection: draft }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze reflection");
      }

      const data = await response.json();
      setReflection(data);
      setDraft("");
    } catch (error) {
      console.error("Reflection analysis failed", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.16),_transparent_24%),linear-gradient(135deg,_#020617_0%,_#030712_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-3 py-3 sm:px-6 lg:px-8 lg:py-6">
        <DashboardHeader userName={user.name} goal={identity?.goal} level={identity?.currentLevel} onLogout={logout} />

        {loading ? (
          <LoadingState title="Preparing your experience" description="The dashboard is loading your profile, roadmap, and resources." />
        ) : (
          <>
            <ProgressOverview
              completion={completion}
              currentPhase={currentPhase}
              completedSteps={completedSteps}
              totalSteps={totalSteps}
              estimatedDuration={roadmap?.estimatedDuration}
              streak={4}
            />

            <div className="mb-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-6">
                <IdentityCard identity={identity} />
                <RoadmapCard roadmap={roadmap} resources={resources} onOpenResource={handleOpenResource} />
              </div>
              <div className="space-y-6">
                <ReflectionCard
                  reflection={reflection}
                  draft={draft}
                  onDraftChange={setDraft}
                  onSubmit={handleSubmitReflection}
                  isSubmitting={submitting}
                />
                <ResourcesCard resources={resources} onOpenResource={handleOpenResource} />
              </div>
            </div>

            {!identity && !roadmap && !resources ? (
              <EmptyState title="Your personalized dashboard will appear here" description="The onboarding flow has not produced a profile yet. Start the experience from the onboarding path to populate it." />
            ) : null}
          </>
        )}
      </div>
    </main>
  );
}
