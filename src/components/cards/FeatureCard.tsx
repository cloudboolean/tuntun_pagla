import { AppIcon } from "@/components/ui/AppIcon";
import type { FeaturePillar } from "@/types";

interface FeatureCardProps {
  item: FeaturePillar;
}

export function FeatureCard({ item }: FeatureCardProps) {
  return (
    <div className="border-t border-[var(--line-strong)] pt-5">
      <div className="flex items-start gap-3">
        <AppIcon
          name={item.icon}
          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-text)]"
          strokeWidth={1.65}
        />
        <div>
          <h3 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
          <p className="mt-2 text-xs leading-[1.85] text-[var(--quiet)]">{item.description}</p>
        </div>
      </div>
    </div>
  );
}
