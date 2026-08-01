import { motion } from "framer-motion";

import { EmptyState } from "./EmptyState";
import { ResourceItem } from "./ResourceItem";
import type { ResourcesCardProps } from "./types";

export function ResourcesCard({ resources, onOpenResource }: ResourcesCardProps) {
  if (!resources?.steps?.length) {
    return <EmptyState title="Resources are on the way" description="Your curated learning picks will appear here once the roadmap is ready." />;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.2 }}
      className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Resources</h2>
          <p className="text-sm text-slate-400">A premium set of curated resources for each milestone.</p>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {resources.steps.map((step) => (
          <div key={step.stepId ?? `${step.stepTitle}`} className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-white">{step.stepTitle ?? "Step"}</h3>
                <p className="text-sm text-slate-400">Curated picks designed to help you move faster.</p>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-200">
                {step.resources?.length ?? 0} resources
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {step.resources?.map((resource) => (
                <ResourceItem key={`${step.stepId}-${resource.title}`} resource={resource} onOpenResource={onOpenResource} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
