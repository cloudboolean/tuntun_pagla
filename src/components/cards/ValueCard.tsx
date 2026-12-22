import type { IconName } from "@/types";
import { AppIcon } from "@/components/ui/AppIcon";

interface ValueCardProps {
  icon: IconName;
  title: string;
  description: string;
}

export function ValueCard({ icon, title, description }: ValueCardProps) {
  return (
    <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <AppIcon name={icon} className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ink)]" />
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-[var(--ink)]">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">{description}</p>
      </div>
    </div>
  );
}
