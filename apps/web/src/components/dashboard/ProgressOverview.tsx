import { Clock3, Compass, Sparkles, Trophy } from "lucide-react";
import { motion } from "framer-motion";

import { StatsCard } from "./StatsCard";
import type { ProgressOverviewProps } from "./types";

export function ProgressOverview({
  completion,
  currentPhase,
  completedSteps,
  totalSteps,
  estimatedDuration,
  streak,
}: ProgressOverviewProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 }}
      className="mb-6 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/85 via-slate-900/70 to-slate-950/90 p-5 shadow-[0_28px_90px_rgba(2,6,23,0.3)] backdrop-blur-xl sm:p-6 lg:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            Progress overview
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Your momentum is building.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-[15px]">
            The experience is turning your ambition into a calm, structured learning loop with clear next steps.
          </p>
        </div>

        <div className="min-w-[220px] rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
          <div className="flex items-center justify-between text-sm text-slate-300">
            <span>Overall completion</span>
            <span className="text-lg font-semibold text-white">{completion}%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 transition-all duration-500" style={{ width: `${completion}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          label="Current phase"
          value={currentPhase ?? "Onboarding"}
          icon={<Compass className="h-5 w-5" />}
          accent="text-cyan-300"
        />
        <StatsCard
          label="Completed steps"
          value={`${completedSteps}/${totalSteps}`}
          icon={<Trophy className="h-5 w-5" />}
          accent="text-emerald-300"
        />
        <StatsCard
          label="Estimated duration"
          value={estimatedDuration ?? "TBD"}
          icon={<Clock3 className="h-5 w-5" />}
          accent="text-violet-300"
        />
        <StatsCard
          label="Learning streak"
          value={streak ? `${streak} days` : "New"}
          icon={<Sparkles className="h-5 w-5" />}
          accent="text-amber-300"
        />
      </div>
    </motion.section>
  );
}
