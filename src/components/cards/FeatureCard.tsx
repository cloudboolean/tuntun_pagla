import type { FeaturePillar } from "@/types";
import { AppIcon } from "@/components/ui/AppIcon";

interface FeatureCardProps {
  item: FeaturePillar;
}

export function FeatureCard({ item }: FeatureCardProps) {
  return (
    <div className="border-t border-[var(--border-strong)] pt-5">
      <div className="flex items-center gap-2.5">
        <AppIcon name={item.icon} className="h-4.5 w-4.5 shrink-0 text-[var(--ink)]" />
        <h3 className="text-base font-semibold text-[var(--ink)]">{item.title}</h3>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{item.description}</p>
    </div>
  );
}
