import { ArrowUpRight, Check } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import type { EngagementModel } from "@/types";

interface EngagementCardProps {
  model: EngagementModel;
}

export function EngagementCard({ model }: EngagementCardProps) {
  const isFeatured = Boolean(model.featured);

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-[3px] border p-7 ${
        isFeatured
          ? "border-[var(--dark-border)] bg-[var(--dark-plane)] text-[var(--dark-ink)]"
          : "border-[var(--line)] bg-[var(--paper-card)] text-[var(--ink)]"
      }`}
    >
      <div>
        <span
          className={`inline-block text-[10px] font-semibold uppercase tracking-[0.16em] ${
            isFeatured ? "text-[var(--signal-bright)]" : "text-[var(--quiet)]"
          }`}
        >
          {model.tag}
        </span>

        <h3
          className={`font-display mt-4 text-2xl font-normal tracking-[-0.02em] ${
            isFeatured ? "text-[var(--dark-ink)]" : "text-[var(--ink)]"
          }`}
        >
          {model.title}
        </h3>
        <p
          className={`mt-2.5 text-xs leading-[1.85] ${
            isFeatured ? "text-[var(--dark-copy)]" : "text-[var(--quiet)]"
          }`}
        >
          {model.summary}
        </p>

        <p
          className={`mt-5 border-t pt-4 text-[11px] ${
            isFeatured
              ? "border-[var(--dark-divider)] text-[var(--dark-muted)]"
              : "border-[var(--line)] text-[var(--quiet)]"
          }`}
        >
          {model.idealFor}
        </p>

        <ul className="mt-5 space-y-2.5">
          {model.points.map((point) => (
            <li
              key={point}
              className={`flex items-start gap-2.5 text-xs leading-relaxed ${
                isFeatured ? "text-[var(--dark-ink)]" : "text-[var(--ink)]"
              }`}
            >
              <Check
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                  isFeatured ? "text-[var(--signal-bright)]" : "text-[var(--signal-text)]"
                }`}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <ActionButton
          to={`/contact/?model=${encodeURIComponent(model.title)}`}
          variant={isFeatured ? "inverted" : "primary"}
          className="w-full"
        >
          Choose {model.title}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </ActionButton>
      </div>
    </div>
  );
}
