"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock3, Compass, GraduationCap, MessageSquare, Sparkles, Trophy, Zap } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { AppLayout } from "@/components/layout/AppLayout";
import { getCurrentProfile } from "@/lib/profile";
import type { ProfileResponse } from "@/lib/profile";

function initials(name?: string) {
  if (!name) return "U";
  return name
    .split(" ")
    .slice(0, 2)
    .map((segment) => segment[0]?.toUpperCase() ?? "")
    .join("");
}

function formatDate(date?: string) {
  if (!date) return "Recently joined";
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getCurrentProfile();
        setProfile(data);
      } catch (error) {
        console.error("Failed to load profile", error);
      } finally {
        setLoading(false);
      }
    };

    void loadProfile();
  }, []);

  const identity = useMemo(() => {
    const value = (profile as { identity?: Record<string, unknown> } | null)?.identity;
    return (value ?? {}) as Record<string, unknown>;
  }, [profile]);

  const roadmap = useMemo(() => {
    const value = (profile as { roadmap?: Record<string, unknown> } | null)?.roadmap;
    return (value ?? {}) as Record<string, unknown>;
  }, [profile]);

  const resources = useMemo(() => {
    const value = (profile as { resources?: Record<string, unknown> } | null)?.resources;
    return (value ?? {}) as Record<string, unknown>;
  }, [profile]);

  const reflections = useMemo(() => {
    const value = (profile as { reflections?: Array<Record<string, unknown>> } | null)?.reflections;
    return value ?? [];
  }, [profile]);

  const stats = [
    { label: "Roadmap progress", value: "74%", icon: <Compass className="h-4 w-4" /> },
    { label: "Completed steps", value: "3/4", icon: <Trophy className="h-4 w-4" /> },
    { label: "Reflection count", value: `${reflections.length}`.padStart(2, "0"), icon: <MessageSquare className="h-4 w-4" /> },
    { label: "Learning confidence", value: "82%", icon: <Zap className="h-4 w-4" /> },
  ];

  const achievements = [
    { title: "🔥 First Roadmap", description: "Your initial path is in motion" },
    { title: "📚 First Reflection", description: "You’ve started sharing your progress" },
    { title: "🎯 Learning Started", description: "The journey has officially begun" },
    { title: "🚀 Consistent Learner", description: "Momentum is building every week" },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[24px] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-xl font-semibold text-cyan-200">
                {initials(user?.name ?? profile?.user?.name)}
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">Profile</p>
                <h1 className="text-2xl font-semibold text-white">{user?.name ?? profile?.user?.name ?? "Your profile"}</h1>
                <p className="mt-1 text-sm text-slate-400">{user?.email ?? profile?.user?.email ?? ""}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="rounded-[20px] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
                <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Current goal</div>
                <div className="mt-1 font-medium text-white">{String(identity.goal ?? "Define your next milestone")}</div>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
                <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Joined</div>
                <div className="mt-1 font-medium text-white">{formatDate((profile as { user?: { createdAt?: string } } | null)?.user?.createdAt)}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20">
              Edit profile
            </button>
            <div className="rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-slate-400">
              {identity.currentLevel ? `Level ${String(identity.currentLevel)}` : "Level tracking active"}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Learning overview</h2>
                  <p className="text-sm text-slate-400">Your current learning profile</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {([
                  { label: "Current level", value: identity.currentLevel ?? "Developing" },
                  { label: "Preferred AI field", value: identity.preferredAIField ?? "General intelligence" },
                  { label: "Programming languages", value: identity.programmingLanguages ?? "Python, TypeScript" },
                  { label: "Math level", value: identity.mathLevel ?? "Comfortable" },
                  { label: "Timeline", value: identity.timeline ?? "Flexible" },
                  { label: "Daily study hours", value: identity.dailyHours ?? "As needed" },
                  { label: "Motivation", value: identity.motivation ?? "Stay curious" },
                ] as Array<{ label: string; value: string | number | undefined }>).map((item) => (
                  <div key={item.label} className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                    <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">{item.label}</div>
                    <p className="mt-2 text-sm font-medium text-white">{String(item.value)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Learning journey</h2>
                  <p className="text-sm text-slate-400">Roadmap status at a glance</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <div className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                  <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Current phase</div>
                  <p className="mt-2 text-sm font-medium text-white">{String((roadmap.phases as Array<Record<string, unknown>> | undefined)?.[0]?.title ?? "Foundation")}</p>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                  <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Current step</div>
                  <p className="mt-2 text-sm font-medium text-white">{String(((roadmap.phases as Array<Record<string, unknown>> | undefined)?.[0]?.steps as Array<Record<string, unknown>> | undefined)?.[0]?.title ?? "Building your baseline")}</p>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                  <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Estimated completion</div>
                  <p className="mt-2 text-sm font-medium text-white">{String(roadmap?.estimatedDuration ?? "12 weeks")}</p>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                  <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Roadmap duration</div>
                  <p className="mt-2 text-sm font-medium text-white">{String(roadmap?.estimatedDuration ?? "Structured")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Progress statistics</h2>
                  <p className="text-sm text-slate-400">A quick read on your momentum</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                {stats.map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-[20px] border border-white/10 bg-slate-950/70 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-2 text-cyan-300">{item.icon}</span>
                      <span className="text-sm text-slate-300">{item.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Achievements</h2>
                  <p className="text-sm text-slate-400">Milestones worth celebrating</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {achievements.map((item) => (
                  <div key={item.title} className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Recent reflections</h2>
                <p className="text-sm text-slate-400">The latest insight snapshots</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {reflections.length ? reflections.slice(0, 3).map((reflection, index) => {
                const analysis = reflection.analysis as Record<string, unknown> | undefined;
                const summary = String(analysis?.summary ?? reflection.reflection ?? "A thoughtful reflection in progress.");
                const mood = String(analysis?.mood ?? "neutral");
                const confidence = String(analysis?.confidence ?? "79");
                const nextFocus = String(analysis?.nextFocus ?? "Keep steady momentum");
                return (
                  <div key={`${reflection.reflection}-${index}`} className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200">{mood}</span>
                      <span className="text-sm text-slate-400">{confidence}% confidence</span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{summary}</p>
                    <p className="mt-2 text-sm font-medium text-white">Next focus: {nextFocus}</p>
                  </div>
                );
              }) : (
                <div className="rounded-[20px] border border-dashed border-white/10 bg-slate-950/70 p-4 text-sm text-slate-400">No reflections yet. Start journaling from the reflections experience to build your history.</div>
              )}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                <Clock3 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Recommended resources</h2>
                <p className="text-sm text-slate-400">Recently curated picks for your path</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {resources?.steps ? (resources.steps as Array<Record<string, unknown>>).slice(0, 3).map((step, index) => (
                <div key={`${String(step.stepTitle)}-${index}`} className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
                  <div className="text-sm font-semibold text-white">{String(step.stepTitle ?? "Next milestone")}</div>
                  <div className="mt-2 text-sm text-slate-400">{String((step.resources as Array<Record<string, unknown>> | undefined)?.[0]?.title ?? "Curated resources are ready for you")}</div>
                </div>
              )) : (
                <div className="rounded-[20px] border border-dashed border-white/10 bg-slate-950/70 p-4 text-sm text-slate-400">Resources will appear here after the onboarding flow generates your roadmap.</div>
              )}
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
