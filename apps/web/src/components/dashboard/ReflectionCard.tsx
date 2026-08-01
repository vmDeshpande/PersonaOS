import { SendHorizonal } from "lucide-react";
import { motion } from "framer-motion";

import { ReflectionSummary } from "./ReflectionSummary";
import type { ReflectionCardProps } from "./types";

export function ReflectionCard({ reflection, draft, onDraftChange, onSubmit, isSubmitting }: ReflectionCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.15 }}
      className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Reflection</h2>
          <p className="text-sm text-slate-400">Capture how your day went and let the agent synthesize it.</p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {reflection ? <ReflectionSummary reflection={reflection} /> : null}

        <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
          <label className="text-sm font-medium text-slate-300" htmlFor="reflection-draft">
            Today’s reflection
          </label>
          <textarea
            id="reflection-draft"
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            rows={5}
            placeholder="Share what you learned, what felt hard, and what you want to focus on next..."
            className="mt-3 w-full rounded-[18px] border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-500/20"
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-400">The reflection agent will analyze mood, confidence, strengths, and next steps.</p>
            <button
              type="button"
              onClick={onSubmit}
              disabled={isSubmitting || !draft.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-[18px] bg-gradient-to-r from-cyan-500 to-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Analyzing..." : <><SendHorizonal className="h-4 w-4" /> Analyze</>}
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
