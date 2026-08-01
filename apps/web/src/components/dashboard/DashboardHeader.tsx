import { Sparkles, UserCircle2, Zap } from "lucide-react";
import { motion } from "framer-motion";

import type { DashboardHeaderProps } from "./types";

export function DashboardHeader({ userName, goal, level, onLogout }: DashboardHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mb-6 rounded-[30px] border border-white/10 bg-slate-950/70 px-4 py-4 shadow-[0_24px_90px_rgba(2,6,23,0.35)] backdrop-blur-2xl sm:px-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-lg shadow-lg shadow-cyan-500/10">
            <Sparkles className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-white">PersonaOS</h1>
            <p className="text-sm text-slate-400">Adaptive growth studio</p>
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
            <span className="max-w-[140px] truncate">{userName ?? "Guest"}</span>
            <div className="ml-1 rounded-full border border-white/10 bg-slate-950/80 px-2 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-400">
              {goal ? "Focused" : "Guest"}
            </div>
            {onLogout ? (
              <button
                type="button"
                onClick={onLogout}
                className="ml-2 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-cyan-400/20 hover:text-white"
              >
                Logout
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {(goal || level) ? (
        <div className="mt-4 flex flex-wrap gap-3 rounded-[22px] border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-400">
          {goal ? <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-cyan-200">Goal: {goal}</span> : null}
          {level ? <span className="rounded-full border border-white/10 px-3 py-1">Level: {level}</span> : null}
        </div>
      ) : null}
    </motion.header>
  );
}
