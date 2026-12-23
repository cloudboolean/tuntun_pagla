import type { IconName } from "@/types";
import { AppIcon } from "@/components/ui/AppIcon";

interface ValueCardProps {
  icon: IconName;
  title: string;
  description: string;
}

export function ValueCard({ icon, title, description }: ValueCardProps) {
  return (
    <div className="flex items-start gap-3.5 rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-5">
      <AppIcon name={icon} className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]" strokeWidth={1.6} />
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-[var(--ink)]">{title}</h3>
        <p className="mt-1.5 text-xs leading-[1.85] text-[var(--quiet)]">{description}</p>
      </div>
    </div>
  );
}
