import type { StatsCardProps } from "./types";

export function StatsCard({ label, value, icon, accent = "text-cyan-300" }: StatsCardProps) {
  return (
    <div className="rounded-[22px] border border-white/10 bg-slate-950/70 p-4">
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <span className={`rounded-xl border border-white/10 bg-slate-900/80 p-2 ${accent}`}>{icon}</span>
        <span>{label}</span>
      </div>
      <p className="mt-3 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}
