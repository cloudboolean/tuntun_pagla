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
      title={item ? item.company : ""}
      subtitle={item ? `${item.sector} · ${item.duration}` : ""}
    >
      {item && (
        <div className="space-y-5">
          {item.videoUrl ? (
            <div className="aspect-video w-full overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--dark-plane)]">
              {item.videoUrl.endsWith(".mp4") ? (
                <video controls autoPlay className="h-full w-full" poster={item.posterImage}>
                  <source src={item.videoUrl} type="video/mp4" />
                </video>
              ) : (
                <iframe
                  src={item.videoUrl}
                  title={`${item.company} video testimonial`}
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          ) : (
            <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6 text-center">
              {item.posterImage && (
                <img
                  src={item.posterImage}
                  width={1024}
                  height={704}
                  alt={`${item.company} preview`}
                  className="media-warm absolute inset-0 h-full w-full object-cover opacity-15"
                />
              )}
              <div className="relative z-10 max-w-md space-y-3 rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper)] p-6 shadow-[6px_6px_0_var(--phone-shadow)]">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] text-[var(--ink)]">
                  <Film className="h-5 w-5" />
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
                  Video Testimonial · {item.duration}
                </div>
                <h4 className="font-display text-lg font-normal text-[var(--ink)]">{item.topic}</h4>
                <p className="text-xs leading-relaxed text-[var(--quiet)]">
                  Recorded client video briefing — key topics covered with our engineering team are
                  outlined below. Request a live architecture walkthrough during a consultation.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--quiet)]">
                <PlayCircle className="h-3.5 w-3.5" />
                Topics:
              </span>
              {item.chapters.map((chapter) => (
                <span
                  key={chapter}
                  className="rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] px-2.5 py-1 text-xs text-[var(--ink)]"
                >
                  {chapter}
                </span>
              ))}
            </div>
            <ActionButton to="/contact/?call=1#inquiry-form" size="sm" onClick={onClose}>
              Request a 30-minute call
            </ActionButton>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
