import { Brain, Cpu, GraduationCap, Rocket, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import type { IdentityCardProps } from "./types";

export function IdentityCard({ identity }: IdentityCardProps) {
  if (!identity) {
    return null;
  }

  const items = [
    { label: "Current level", value: identity.currentLevel ?? "Emerging", icon: <Rocket className="h-4 w-4" /> },
    { label: "Programming languages", value: identity.programmingLanguages ?? "Python, TypeScript", icon: <Cpu className="h-4 w-4" /> },
    { label: "Math level", value: identity.mathLevel ?? "Comfortable", icon: <Sparkles className="h-4 w-4" /> },
    { label: "Preferred AI field", value: identity.preferredAIField ?? "General intelligence", icon: <Brain className="h-4 w-4" /> },
    { label: "Timeline", value: identity.timeline ?? "Flexible", icon: <GraduationCap className="h-4 w-4" /> },
    { label: "Daily hours", value: identity.dailyHours ?? "As needed", icon: <Sparkles className="h-4 w-4" /> },
    { label: "Motivation", value: identity.motivation ?? "Stay curious", icon: <Rocket className="h-4 w-4" /> },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5 shadow-[0_24px_90px_rgba(2,6,23,0.28)] backdrop-blur-xl"
    >
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-lg">
          <Brain className="h-5 w-5 text-cyan-300" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Identity</h2>
          <p className="text-sm text-slate-400">Your current growth signature</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="rounded-[20px] border border-white/10 bg-slate-950/70 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span className="rounded-xl border border-white/10 bg-slate-900/80 p-2 text-cyan-300">{item.icon}</span>
              <span>{item.label}</span>
            </div>
            <p className="mt-2 text-sm font-medium text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
