import { motion } from "framer-motion";

import { EmptyState } from "./EmptyState";
import { RoadmapPhase } from "./RoadmapPhase";
import type { RoadmapCardProps } from "./types";

export function RoadmapCard({ roadmap, resources, onOpenResource }: RoadmapCardProps) {
  if (!roadmap?.phases?.length) {
    return <EmptyState title="Your roadmap is still forming" description="Once the onboarding conversation is complete, your milestone plan will appear here." />;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.15 }}
      className="rounded-[32px] border border-white/10 bg-slate-900/80 p-4 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl sm:p-6"
    >
      <div className="flex flex-col gap-3 rounded-[24px] border border-white/10 bg-slate-950/70 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-300">
            Personalized roadmap
          </div>
          <h2 className="mt-3 text-2xl font-semibold text-white">{roadmap.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">{roadmap.summary}</p>
        </div>
        <div className="rounded-[20px] border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">
          <div className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Estimated</div>
          <div className="mt-1 font-semibold text-white">{roadmap.estimatedDuration}</div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {roadmap.phases.map((phase, index) => (
          <RoadmapPhase key={phase.id ?? `${phase.title}-${index}`} phase={phase} index={index} resources={resources} isDefaultOpen={index === 0} onOpenResource={onOpenResource} />
        ))}
      </div>
    </motion.section>
  );
}
