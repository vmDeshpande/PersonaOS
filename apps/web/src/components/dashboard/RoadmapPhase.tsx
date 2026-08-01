import { motion } from "framer-motion";

import { RoadmapStep } from "./RoadmapStep";
import type { RoadmapPhaseProps } from "./types";

export function RoadmapPhase({ phase, index, resources, isDefaultOpen = false, onOpenResource }: RoadmapPhaseProps) {
  const phaseResourceCount = (phase.steps ?? []).reduce((count, step) => {
    const curated = resources?.steps?.find((resource) => resource.stepId === step.id);
    return count + (curated?.resources?.length ? 1 : 0);
  }, 0);

  return (
    <motion.details
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="group rounded-[24px] border border-white/10 bg-slate-950/70 p-4 transition-all duration-200 hover:border-cyan-400/20"
      open={isDefaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 to-sky-500/10 text-lg shadow-inner shadow-cyan-400/10">
              {index === 0 ? "✨" : index === 1 ? "🧠" : index === 2 ? "⚡" : "🚀"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-white">{phase.title}</h3>
                <span className="rounded-full border border-white/10 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                  {(phase.steps ?? []).length} steps
                </span>
                {phaseResourceCount > 0 ? (
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                    {phaseResourceCount} resources
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-slate-400">{phase.objective}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/10 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
            {phase.duration}
          </span>
          <span className="text-sm text-slate-500 transition group-open:rotate-45">+</span>
        </div>
      </summary>

      <div className="mt-4 rounded-[22px] border border-white/10 bg-slate-900/70 p-4">
        <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400" style={{ width: `${Math.min(100, 35 + index * 20)}%` }} />
        </div>

        <div className="space-y-3">
          {(phase.steps ?? []).map((step) => {
            const curated = resources?.steps?.find((resource) => resource.stepId === step.id);
            return <RoadmapStep key={step.id ?? step.title} step={step} curated={curated} onOpenResource={onOpenResource} />;
          })}
        </div>
      </div>
    </motion.details>
  );
}
