import { Play } from "lucide-react";
import type { VideoTestimonial } from "@/types";

interface VideoTestimonialCardProps {
  item: VideoTestimonial;
  onPlay: (item: VideoTestimonial) => void;
}

export function VideoTestimonialCard({ item, onPlay }: VideoTestimonialCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-md">
      <div>
        <button
          type="button"
          onClick={() => onPlay(item)}
          className="relative block aspect-video w-full cursor-pointer overflow-hidden bg-[var(--surface-subtle)] text-left"
          aria-label={`Play video testimonial from ${item.name}`}
        >
          {item.posterImage ? (
            <img
              src={item.posterImage}
              alt={`${item.company} video testimonial preview`}
              loading="lazy"
              className="media-editorial h-full w-full object-cover group-hover:scale-[1.03]"
            />
          ) : (
            <div className="h-full w-full bg-[var(--surface-subtle)]" />
          )}
          <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/15" />

          <div className="absolute bottom-3 right-3 rounded-full bg-black/75 px-2.5 py-1 text-xs font-medium text-white">
            {item.duration}
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] shadow-xl transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        </button>

        <div className="p-6">
          <div className="text-xs font-medium text-[var(--ink-muted)]">{item.sector}</div>
          <h3 className="mt-1.5 text-lg font-semibold text-[var(--ink)]">{item.topic}</h3>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--ink)]">
              {item.initials}
            </div>
            <div>
              <div className="text-sm font-semibold text-[var(--ink)]">{item.name}</div>
              <div className="text-xs text-[var(--ink-muted)]">
                {item.role}, {item.company}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] px-6 py-3.5">
        <span className="text-xs text-[var(--ink-muted)]">{item.chapters.join(" · ")}</span>
        <button
          type="button"
          onClick={() => onPlay(item)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--ink)] hover:underline"
        >
          <Play className="h-3 w-3" />
          Watch
        </button>
      </div>
    </article>
  );
}
