import { Film, PlayCircle } from "lucide-react";
import type { VideoTestimonial } from "@/types";
import { ActionButton } from "@/components/ui/ActionButton";
import { ModalDialog } from "@/components/ui/ModalDialog";

interface VideoTestimonialModalProps {
  item: VideoTestimonial | null;
  onClose: () => void;
}

export function VideoTestimonialModal({ item, onClose }: VideoTestimonialModalProps) {
  return (
    <ModalDialog
      open={Boolean(item)}
      onClose={onClose}
      title={item ? `${item.name} — ${item.company}` : ""}
      subtitle={item ? `${item.role} · ${item.sector} · ${item.duration}` : ""}
    >
      {item && (
        <div className="space-y-5">
          {item.videoUrl ? (
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-black">
              {item.videoUrl.endsWith(".mp4") ? (
                <video controls autoPlay className="h-full w-full" poster={item.posterImage}>
                  <source src={item.videoUrl} type="video/mp4" />
                </video>
              ) : (
                <iframe
                  src={item.videoUrl}
                  title={`${item.name} video testimonial`}
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          ) : (
            <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-6 text-center">
              {item.posterImage && (
                <img
                  src={item.posterImage}
                  alt={`${item.company} preview`}
                  className="absolute inset-0 h-full w-full object-cover opacity-15"
                />
              )}
              <div className="relative z-10 max-w-md space-y-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-sm">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-[var(--ink)]">
                  <Film className="h-5 w-5" />
                </div>
                <div className="text-xs font-medium text-[var(--ink-muted)]">
                  Video Testimonial · {item.duration}
                </div>
                <h4 className="text-base font-semibold text-[var(--ink)]">{item.topic}</h4>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  Add an MP4, YouTube, or Vimeo embed URL to{" "}
                  <code className="rounded bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[11px]">
                    videoUrl
                  </code>{" "}
                  in <code className="text-[11px]">src/data/testimonials.ts</code> to enable playback.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                <PlayCircle className="h-3.5 w-3.5" />
                Topics:
              </span>
              {item.chapters.map((chapter) => (
                <span
                  key={chapter}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 text-xs text-[var(--ink-secondary)]"
                >
                  {chapter}
                </span>
              ))}
            </div>
            <ActionButton to="/contact" size="sm" onClick={onClose}>
              Book a discovery call
            </ActionButton>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
