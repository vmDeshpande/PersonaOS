"use client";

import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Brain,
  Clock3,
  Compass,
  PlayCircle,
  SendHorizonal,
  Sparkles,
  UserCircle2,
  Zap,
} from "lucide-react";
import { analyzeIdentity } from "@/lib/api";
import { useAuth } from "@/components/auth/auth-provider";

export default function OnboardingPage() {
  const { user, logout } = useAuth();
  const [input, setInput] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [identity, setIdentity] = useState<any>(null);
  const [roadmap, setRoadmap] = useState<any>(null);
  const [resources, setResources] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([
    {
      role: "assistant",
      content:
        "Hi 👋 I’m shaping your personalized growth path. Tell me what you want to become.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const completionPercentage = roadmap
    ? 100
    : identity
      ? 78
      : currentQuestion
        ? 42
        : 18;

  const suggestionPrompts = [
    "I want to become an AI engineer in 12 months",
    "I’m a beginner who wants a structured learning plan",
    "I want to focus on machine learning and product building",
  ];

  const getResourceTypeMeta = (type?: string) => {
    const value = (type ?? "").toLowerCase();

    if (value.includes("youtube") || value.includes("video")) {
      return {
        icon: <PlayCircle className="h-5 w-5" />,
        accent: "border-red-400/20 bg-red-500/10 text-red-200",
      };
    }

    if (value.includes("book")) {
      return {
        icon: <BookOpen className="h-5 w-5" />,
        accent: "border-amber-400/20 bg-amber-500/10 text-amber-200",
      };
    }

    if (value.includes("doc") || value.includes("documentation")) {
      return {
        icon: <Compass className="h-5 w-5" />,
        accent: "border-violet-400/20 bg-violet-500/10 text-violet-200",
      };
    }

    if (value.includes("course")) {
      return {
        icon: <BadgeCheck className="h-5 w-5" />,
        accent: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200",
      };
    }

    return {
      icon: <Sparkles className="h-5 w-5" />,
      accent: "border-sky-400/20 bg-sky-500/10 text-sky-200",
    };
  };

  const getDifficultyClass = (difficulty?: string) => {
    const value = (difficulty ?? "Beginner").toLowerCase();

    if (value.includes("advanced")) {
      return "border-rose-400/20 bg-rose-500/10 text-rose-200";
    }

    if (value.includes("intermediate")) {
      return "border-amber-400/20 bg-amber-500/10 text-amber-200";
    }

    return "border-emerald-400/20 bg-emerald-500/10 text-emerald-200";
  };

  const getResourceSearchUrl = (resource: any) => {
    const title = resource?.title ?? "";
    const provider = resource?.provider ?? "";
    const query = encodeURIComponent(`${title} ${provider}`.trim());
    const type = (resource?.type ?? "").toLowerCase();

    if (type.includes("youtube") || type.includes("video")) {
      return `https://www.youtube.com/results?search_query=${query}`;
    }

    return `https://www.google.com/search?q=${query}`;
  };

  const handleOpenResource = (resource: any) => {
    if (typeof window !== "undefined") {
      window.open(
        getResourceSearchUrl(resource),
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  async function submitAnswer(answerOverride?: string) {
    const answer = (answerOverride ?? input).trim();
    if (!answer) return;

    const userMessage = answer;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const data = await analyzeIdentity(userMessage);

      setIdentity(data.identity);
      setCurrentQuestion(data.nextQuestion);

      if (data.roadmap) {
        setRoadmap(data.roadmap ?? null);
      }

      if (data.curatedResources) {
        setResources(data.curatedResources);
      }

      if (data.completed) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Perfect — your roadmap is ready and I’m formatting it into a clear next-step plan.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.nextQuestion.title,
          },
        ]);
      }
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = () => submitAnswer();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.16),_transparent_24%),linear-gradient(135deg,_#020617_0%,_#030712_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-3 py-3 sm:px-6 lg:px-8 lg:py-6">
        <header className="mb-5 rounded-[28px] border border-white/10 bg-slate-950/75 px-4 py-4 shadow-[0_24px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-lg shadow-lg shadow-cyan-500/10">
                <Sparkles className="h-5 w-5 text-cyan-300" />
              </div>
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-white">
                  PersonaOS
                </h1>
                <p className="text-sm text-slate-400">
                  Adaptive onboarding studio
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                Live intelligence
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-300">
                <Zap className="h-4 w-4 text-cyan-300" />
                Personalized guidance
              </div>
              <div className="relative ml-1 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
                <UserCircle2 className="h-4 w-4 text-cyan-300" />
                <span className="max-w-[140px] truncate">
                  {user?.name ?? "Guest"}
                </span>
                <div className="ml-1 rounded-full border border-white/10 bg-slate-950/80 px-2 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  {user?.email ? "Signed in" : "Guest"}
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="ml-2 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-cyan-400/20 hover:text-white"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-6 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/85 via-slate-900/70 to-slate-950/90 p-5 shadow-[0_28px_90px_rgba(2,6,23,0.3)] backdrop-blur-xl sm:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">
                <Brain className="h-3.5 w-3.5" />
                Curate your future
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Shape a sharper identity with calm, guided momentum.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-[15px]">
                Your responses unlock a tailored profile, a milestone roadmap,
                and carefully chosen resources that feel built for your pace.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                {
                  label: "Progress",
                  value: `${completionPercentage}%`,
                  accent: "text-cyan-300",
                },
                {
                  label: "Roadmap",
                  value: roadmap ? "Ready" : "Building",
                  accent: "text-emerald-300",
                },
                {
                  label: "Resources",
                  value: resources ? "Curated" : "Pending",
                  accent: "text-violet-300",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[22px] border border-white/10 bg-slate-950/70 p-4"
                >
                  <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
                    {item.label}
                  </div>
                  <div className={`mt-2 text-lg font-semibold ${item.accent}`}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="grid flex-1 gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <section className="flex min-h-0 flex-col gap-6">
            <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-3 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-white/10 bg-slate-950/70 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-white">Conversation</p>
                  <p className="text-sm text-slate-400">
                    A thoughtful back-and-forth that becomes your growth plan
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Active
                </div>
              </div>

              <div className="h-[480px] overflow-y-auto rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,_rgba(15,23,42,0.95),_rgba(2,6,23,0.98))] p-4 sm:p-5">
                <div className="space-y-4">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[90%] rounded-[22px] px-4 py-3 text-sm leading-7 shadow-sm sm:max-w-xl sm:px-5 ${
                          msg.role === "user"
                            ? "bg-gradient-to-br from-cyan-500 to-sky-400 text-slate-950"
                            : "border border-white/10 bg-slate-900/90 text-slate-100"
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="rounded-[22px] border border-white/10 bg-slate-900/90 px-4 py-3 shadow-sm">
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.2s]" />
                          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.1s]" />
                          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-cyan-400" />
                          <span className="ml-1">
                            PersonaOS is crafting your next step...
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {roadmap && (
              <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-4 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl sm:p-6">
                <div className="flex flex-col gap-3 rounded-[24px] border border-white/10 bg-slate-950/70 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-300">
                      <Compass className="h-3.5 w-3.5" />
                      Personalized roadmap
                    </div>
                    <h2 className="mt-3 text-2xl font-semibold text-white">
                      {roadmap.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
                      {roadmap.summary}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">
                    <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
                      Estimated
                    </div>
                    <div className="mt-1 font-semibold text-white">
                      {roadmap.estimatedDuration}
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {roadmap.phases.map((phase: any, index: number) => {
                    const phaseResourceCount = phase.steps.reduce(
                      (count: number, step: any) =>
                        count +
                        (resources?.steps?.some(
                          (resource: any) => resource.stepId === step.id,
                        )
                          ? 1
                          : 0),
                      0,
                    );

                    return (
                      <details
                        key={phase.id}
                        className="group rounded-[24px] border border-white/10 bg-slate-950/70 p-4 transition-all duration-200 hover:border-cyan-400/20"
                        open={index === 0}
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-lg shadow-inner shadow-cyan-400/10">
                                {index === 0
                                  ? "✨"
                                  : index === 1
                                    ? "🧠"
                                    : index === 2
                                      ? "⚡"
                                      : "🚀"}
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="text-lg font-semibold text-white">
                                    {phase.title}
                                  </h3>
                                  <span className="rounded-full border border-white/10 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                                    {phase.steps.length} steps
                                  </span>
                                  {phaseResourceCount > 0 && (
                                    <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                                      {phaseResourceCount} resources
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-sm text-slate-400">
                                  {phase.objective}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-full border border-white/10 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
                              {phase.duration}
                            </span>
                            <span className="text-sm text-slate-500 transition group-open:rotate-45">
                              +
                            </span>
                          </div>
                        </summary>

                        <div className="mt-4 rounded-[22px] border border-white/10 bg-slate-900/70 p-4">
                          <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400"
                              style={{
                                width: `${Math.min(100, 35 + index * 20)}%`,
                              }}
                            />
                          </div>

                          <div className="space-y-3">
                            {phase.steps.map((step: any) => {
                              const curated = resources?.steps?.find(
                                (resource: any) => resource.stepId === step.id,
                              );

                              return (
                                <div
                                  key={step.id}
                                  className="rounded-[20px] border border-white/10 bg-slate-950/80 p-4 shadow-[0_10px_30px_rgba(2,6,23,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/20"
                                >
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="flex gap-3">
                                      <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded border border-cyan-400/30 text-[10px] text-cyan-300">
                                        ◻
                                      </div>
                                      <div>
                                        <h4 className="font-medium text-white">
                                          {step.title}
                                        </h4>
                                        <p className="mt-1 text-sm leading-7 text-slate-400">
                                          {step.description}
                                        </p>
                                      </div>
                                    </div>
                                    <span className="rounded-full border border-white/10 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
                                      {step.estimatedHours} hrs
                                    </span>
                                  </div>

                                  {curated && (
                                    <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-slate-900/70 to-sky-400/5 p-4">
                                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                          <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">
                                            Recommended resources
                                          </div>
                                          <p className="mt-1 text-sm text-slate-400">
                                            {curated.resources.length} curated
                                            picks
                                          </p>
                                        </div>
                                        <div className="rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 text-[11px] font-medium text-slate-300">
                                          {curated.resources.length} items
                                        </div>
                                      </div>

                                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                        {curated.resources.map(
                                          (
                                            resource: any,
                                            resourceIndex: number,
                                          ) => {
                                            const meta = getResourceTypeMeta(
                                              resource.type,
                                            );
                                            const difficultyClass =
                                              getDifficultyClass(
                                                resource.difficulty,
                                              );

                                            return (
                                              <div
                                                key={resourceIndex}
                                                className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-slate-950/80 p-4 shadow-[0_10px_35px_rgba(2,6,23,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:shadow-[0_16px_36px_rgba(56,189,248,0.15)]"
                                              >
                                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-sky-400/5 opacity-0 transition duration-300 group-hover:opacity-100" />
                                                <div className="relative">
                                                  <div className="flex items-start justify-between gap-3">
                                                    <div
                                                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${meta.accent}`}
                                                    >
                                                      {meta.icon}
                                                    </div>
                                                    <span
                                                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${difficultyClass}`}
                                                    >
                                                      {resource.difficulty ??
                                                        "Beginner"}
                                                    </span>
                                                  </div>

                                                  <div className="mt-4">
                                                    <h5 className="text-sm font-semibold text-white">
                                                      {resource.title}
                                                    </h5>
                                                    <p className="mt-1 text-sm text-cyan-300">
                                                      {resource.provider ??
                                                        "Premium resource"}
                                                    </p>
                                                  </div>

                                                  <div className="mt-3 flex flex-wrap gap-2">
                                                    <span className="rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-300">
                                                      {resource.estimatedTime ??
                                                        "Flexible"}
                                                    </span>
                                                  </div>

                                                  <p className="mt-3 text-sm leading-7 text-slate-400">
                                                    {resource.reason}
                                                  </p>

                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      handleOpenResource(
                                                        resource,
                                                      )
                                                    }
                                                    className="mt-4 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3.5 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
                                                  >
                                                    Open Resource
                                                  </button>
                                                </div>
                                              </div>
                                            );
                                          },
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </details>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">Progress</p>
                  <p className="text-sm text-slate-400">
                    Your profile is coming alive
                  </p>
                </div>
                <div className="text-2xl font-semibold text-white">
                  {completionPercentage}%
                </div>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  {
                    label: "Current goal",
                    value: identity?.goal ?? "Define your next milestone",
                  },
                  {
                    label: "Timeline",
                    value: identity?.timeline ?? "Flexible",
                  },
                  {
                    label: "Daily hours",
                    value: identity?.dailyHours ?? "As needed",
                  },
                  {
                    label: "Motivation",
                    value: identity?.motivation ?? "Stay curious",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4"
                  >
                    <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">
                      {item.label}
                    </div>
                    <div className="mt-2 text-sm font-medium text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {identity ? (
              <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-lg">
                    <Brain className="h-5 w-5 text-cyan-300" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      Current identity
                    </h2>
                    <p className="text-sm text-slate-400">
                      Snapshot of your direction
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    {
                      label: "Current level",
                      value: identity?.currentLevel ?? "Emerging",
                      icon: "✨",
                    },
                    {
                      label: "Programming languages",
                      value:
                        identity?.programmingLanguages ?? "Python, TypeScript",
                      icon: "💻",
                    },
                    {
                      label: "Math level",
                      value: identity?.mathLevel ?? "Comfortable",
                      icon: "📐",
                    },
                    {
                      label: "Preferred AI field",
                      value:
                        identity?.preferredAIField ?? "General intelligence",
                      icon: "🤖",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4"
                    >
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-[32px] border border-dashed border-white/10 bg-slate-900/60 p-6 text-center text-sm text-slate-400">
                <div className="text-2xl">🪄</div>
                <p className="mt-3 text-white">
                  Your identity profile will appear here.
                </p>
                <p className="mt-2">
                  Answer a few questions to unlock your tailored roadmap.
                </p>
              </div>
            )}
          </aside>
        </div>

        <section className="mt-6 rounded-[32px] border border-white/10 bg-slate-900/80 p-3 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl sm:p-5">
          <div className="mb-4 flex flex-wrap gap-2">
            {suggestionPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => submitAnswer(prompt)}
                className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/20 hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>

          {currentQuestion?.type === "single-choice" &&
          currentQuestion.options ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((option: string) => {
                const isSelected = input === option;

                return (
                  <button
                    key={option}
                    onClick={() => {
                      setInput(option);
                      setTimeout(() => submitAnswer(option), 50);
                    }}
                    className={`rounded-[18px] border px-4 py-3 text-sm font-medium transition-all duration-200 sm:px-5 ${
                      isSelected
                        ? "border-cyan-400/30 bg-cyan-500/15 text-cyan-100 shadow-[0_0_0_1px_rgba(56,189,248,0.2)]"
                        : "border-white/10 bg-slate-950/70 text-slate-200 hover:border-cyan-400/20 hover:bg-slate-800/80"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Type your answer..."
                className="flex-1 rounded-[18px] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-500/20"
              />

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-[18px] bg-gradient-to-r from-cyan-500 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  "Thinking..."
                ) : (
                  <>
                    <SendHorizonal className="h-4 w-4" /> Send
                  </>
                )}
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
