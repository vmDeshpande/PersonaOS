import { motion } from "framer-motion";

import type { LoadingStateProps } from "./types";

export function LoadingState({ title, description }: LoadingStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6 text-center shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-500/10">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-400/40 border-t-cyan-300" />
      </div>
      <p className="mt-4 text-lg font-semibold text-white">{title}</p>
      {description ? <p className="mt-2 text-sm text-slate-400">{description}</p> : null}
    </motion.div>
  );
}
