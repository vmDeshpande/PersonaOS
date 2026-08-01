import type { ResourceEmbedProps } from "./types";

export function ResourceEmbed({ resource }: ResourceEmbedProps) {
  const type = (resource.type ?? "").toLowerCase();
  const youtubeId = resource.youtubeId || resource.url?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/)?.[1];

  if (type.includes("youtube") || type.includes("video") || youtubeId) {
    return (
      <div className="mt-4 overflow-hidden rounded-[18px] border border-white/10 bg-slate-900/80">
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={resource.title}
            className="h-44 w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-44 items-center justify-center px-4 text-center text-sm text-slate-400">
            Watch this resource on YouTube for a richer experience.
          </div>
        )}
      </div>
    );
  }

  return null;
}
