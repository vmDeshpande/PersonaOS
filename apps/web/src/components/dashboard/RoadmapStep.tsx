import { motion } from "framer-motion";

import { ResourceItem } from "./ResourceItem";
import type { RoadmapStepProps } from "./types";

export function RoadmapStep({ step, curated, onOpenResource }: RoadmapStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[20px] border border-white/10 bg-slate-950/80 p-4 shadow-[0_10px_30px_rgba(2,6,23,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/20"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-3">
          <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded border border-cyan-400/30 text-[10px] text-cyan-300">
            ◻
          </div>
          <div>
            <h4 className="font-medium text-white">{step.title}</h4>
            <p className="mt-1 text-sm leading-7 text-slate-400">{step.description}</p>
          </div>
        </div>
        <span className="rounded-full border border-white/10 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
          {step.estimatedHours} hrs
        </span>
      </div>

      {curated?.resources?.length ? (
        <div className="mt-5 rounded-[24px] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-slate-900/70 to-sky-400/5 p-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">Recommended resources</div>
              <p className="mt-1 text-sm text-slate-400">{curated.resources.length} curated picks</p>
            </div>
            <div className="rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 text-[11px] font-medium text-slate-300">
              {curated.resources.length} items
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {curated.resources.map((resource) => (
              <ResourceItem key={`${curated.stepId}-${resource.title}`} resource={resource} onOpenResource={onOpenResource} />
            ))}
          </div>
        </div>
      ) : null}
    </motion.div>
  );
}
