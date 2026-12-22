import { Check } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import type { EngagementModel } from "@/types";

interface EngagementCardProps {
  model: EngagementModel;
}

export function EngagementCard({ model }: EngagementCardProps) {
  const isFeatured = Boolean(model.featured);

  return (
    <div
      className={`h-full rounded-2xl bg-[var(--surface)] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 ${
        isFeatured ? "border-2 border-[var(--accent)] shadow-sm" : "border border-[var(--border)]"
      }`}
    >
      <div className="flex h-full flex-col justify-between p-7">
        <div>
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
              isFeatured
                ? "bg-[var(--accent)] text-white"
                : "bg-[var(--surface-subtle)] text-[var(--ink-muted)]"
            }`}
          >
            {model.tag}
          </span>

          <h3 className="mt-4 text-lg font-semibold text-[var(--ink)]">{model.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{model.summary}</p>

          <p className="mt-4 border-t border-[var(--border)] pt-4 text-xs text-[var(--ink-muted)]">
            {model.idealFor}
          </p>

          <ul className="mt-5 space-y-2.5">
            {model.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <ActionButton
            to={`/contact?model=${encodeURIComponent(model.title)}`}
            variant={isFeatured ? "primary" : "secondary"}
            className="w-full"
          >
            Choose {model.title}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
