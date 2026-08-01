import { BadgeCheck, Brain, MessageSquare, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import type { ReflectionData } from "./types";

function getMoodMeta(mood?: string) {
  const value = (mood ?? "neutral").toLowerCase();
  if (value === "frustrated") {
    return { label: "Frustrated", accent: "border-rose-400/20 bg-rose-500/10 text-rose-200" };
  }
  if (value === "motivated") {
    return { label: "Motivated", accent: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200" };
  }
  return { label: "Neutral", accent: "border-sky-400/20 bg-sky-500/10 text-sky-200" };
}

function getProgressMeta(progress?: string) {
  const value = (progress ?? "moderate").toLowerCase();
  if (value === "high") {
    return { label: "High", accent: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200" };
  }
  if (value === "low") {
    return { label: "Low", accent: "border-amber-400/20 bg-amber-500/10 text-amber-200" };
  }
  return { label: "Moderate", accent: "border-cyan-400/20 bg-cyan-500/10 text-cyan-200" };
}

export function ReflectionSummary({ reflection }: { reflection: ReflectionData }) {
  const moodMeta = getMoodMeta(reflection.mood);
  const progressMeta = getProgressMeta(reflection.progress);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[24px] border border-white/10 bg-slate-950/70 p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Reflection snapshot</p>
            <p className="text-sm text-slate-400">Your latest learning signals</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${moodMeta.accent}`}>{moodMeta.label}</span>
          <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${progressMeta.accent}`}>{progressMeta.label}</span>
        </div>
      </div>

      <div className="mt-5 rounded-[20px] border border-white/10 bg-slate-900/80 p-4">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <MessageSquare className="h-4 w-4 text-cyan-300" />
          <span>Summary</span>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-400">{reflection.summary}</p>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-[20px] border border-white/10 bg-slate-900/80 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">Confidence</div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400" style={{ width: `${reflection.confidence ?? 0}%` }} />
          </div>
          <p className="mt-2 text-sm font-semibold text-white">{reflection.confidence ?? 0}%</p>
        </div>
        <div className="rounded-[20px] border border-white/10 bg-slate-900/80 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">Next focus</div>
          <p className="mt-3 text-sm font-medium text-white">{reflection.nextFocus}</p>
        </div>
      </div>

      {reflection.strengths?.length ? (
        <div className="mt-4 rounded-[20px] border border-white/10 bg-slate-900/80 p-4">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <BadgeCheck className="h-4 w-4 text-emerald-300" />
            <span>Strengths</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {reflection.strengths.map((item) => (
              <span key={item} className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">{item}</span>
            ))}
          </div>
        </div>
      ) : null}

      {reflection.weakAreas?.length ? (
        <div className="mt-4 rounded-[20px] border border-white/10 bg-slate-900/80 p-4">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>Weak areas</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {reflection.weakAreas.map((item) => (
              <span key={item} className="rounded-full border border-amber-400/20 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-200">{item}</span>
            ))}
          </div>
        </div>
      ) : null}

      {reflection.recommendations?.length ? (
        <div className="mt-4 rounded-[20px] border border-white/10 bg-slate-900/80 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">Recommendations</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {reflection.recommendations.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </motion.div>
  );
}
