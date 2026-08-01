import { BookOpen, Compass, GraduationCap, PlayCircle, Sparkles } from "lucide-react";

import type { ResourceItemProps } from "./types";
import { ResourceEmbed } from "./ResourceEmbed";

function getResourceMeta(type?: string) {
  const value = (type ?? "").toLowerCase();
  if (value.includes("youtube") || value.includes("video")) {
    return { icon: <PlayCircle className="h-5 w-5" />, accent: "border-red-400/20 bg-red-500/10 text-red-200" };
  }
  if (value.includes("book")) {
    return { icon: <BookOpen className="h-5 w-5" />, accent: "border-amber-400/20 bg-amber-500/10 text-amber-200" };
  }
  if (value.includes("doc") || value.includes("documentation")) {
    return { icon: <Compass className="h-5 w-5" />, accent: "border-violet-400/20 bg-violet-500/10 text-violet-200" };
  }
  if (value.includes("course")) {
    return { icon: <GraduationCap className="h-5 w-5" />, accent: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200" };
  }
  return { icon: <Sparkles className="h-5 w-5" />, accent: "border-sky-400/20 bg-sky-500/10 text-sky-200" };
}

export function ResourceItem({ resource, onOpenResource }: ResourceItemProps) {
  const meta = getResourceMeta(resource.type);

  return (
    <div className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-slate-950/80 p-4 shadow-[0_10px_35px_rgba(2,6,23,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:shadow-[0_16px_36px_rgba(56,189,248,0.15)]">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-sky-400/5 opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${meta.accent}`}>
            {meta.icon}
          </div>
          <span className="rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-300">
            {resource.difficulty ?? "Beginner"}
          </span>
        </div>

        <div className="mt-4">
          <h5 className="text-sm font-semibold text-white">{resource.title}</h5>
          <p className="mt-1 text-sm text-cyan-300">{resource.provider ?? "Premium resource"}</p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-300">
            {resource.estimatedTime ?? "Flexible"}
          </span>
          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200">
            {resource.type ?? "resource"}
          </span>
        </div>

        <p className="mt-3 text-sm leading-7 text-slate-400">{resource.reason}</p>

        <ResourceEmbed resource={resource} />

        <button
          type="button"
          onClick={() => onOpenResource?.(resource)}
          className="mt-4 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3.5 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
        >
          Open Resource
        </button>
      </div>
    </div>
  );
}
