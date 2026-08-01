import { motion } from "framer-motion";

import type { EmptyStateProps } from "./types";

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[28px] border border-dashed border-white/10 bg-slate-900/60 p-6 text-center text-sm text-slate-400 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl"
    >
      <div className="text-2xl">🪄</div>
      <p className="mt-3 text-white">{title}</p>
      <p className="mt-2">{description}</p>
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3.5 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
        >
          {actionLabel}
        </button>
      ) : null}
    </motion.div>
  );
}
