import { logoSources } from "@/utils/responsiveImages";
import { Play } from "lucide-react";
import type { VideoTestimonial } from "@/types";

interface VideoTestimonialCardProps {
  item: VideoTestimonial;
  onPlay: (item: VideoTestimonial) => void;
}

export function VideoTestimonialCard({ item, onPlay }: VideoTestimonialCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] transition-colors hover:border-[var(--ink)]">
      <div>
        <button
          type="button"
          onClick={() => onPlay(item)}
          className="relative block aspect-video w-full cursor-pointer overflow-hidden border-b border-[var(--line)] bg-[var(--plane)] text-left"
          aria-label={`Play video testimonial from ${item.company}`}
        >
          {item.posterImage ? (
            <img
              src={item.posterImage}
              width={1024}
              height={704}
              alt={`${item.company} video testimonial preview`}
              loading="lazy"
              className="media-warm h-full w-full object-cover group-hover:scale-[1.03]"
            />
          ) : (
            <span className="block h-full w-full bg-[var(--plane)]" />
          )}
          <span className="absolute inset-0 bg-[#1b1815]/30 transition-colors group-hover:bg-[#1b1815]/15" />

          <span className="absolute bottom-3 right-3 rounded-[3px] bg-[var(--ink)] px-2.5 py-1 text-[11px] font-semibold text-[var(--paper)]">
            {item.duration}
          </span>

          <span className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[3px] border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] shadow-[4px_4px_0_var(--signal)] transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </span>
        </button>

        <div className="p-6">
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
            {item.sector}
          </div>
          <h2 className="font-display mt-2 text-xl font-normal text-[var(--ink)]">{item.topic}</h2>

          <div className="mt-4 flex items-center gap-3">
            <div className="logo-plate flex h-10 aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--logo-border)]">
              <img
                src={item.logo}
                srcSet={logoSources(item.logo)}
                sizes="73px"
                width={800}
                height={440}
                alt={`${item.company} logo`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--ink)]">{item.company}</div>
              <div className="text-[11px] text-[var(--quiet)]">{item.sector}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--line)] px-6 py-3.5">
        <span className="text-[11px] text-[var(--quiet)]">{item.chapters.join(" · ")}</span>
        <button
          type="button"
          aria-label={`Watch testimonial from ${item.company}`}
          onClick={() => onPlay(item)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
        >
          <Play className="h-3 w-3" />
          Watch
        </button>
      </div>
    </article>
  );
}
