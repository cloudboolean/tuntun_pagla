import type { IndustryItem } from "@/types";
import { AppIcon } from "@/components/ui/AppIcon";

interface IndustryTileProps {
  item: IndustryItem;
}

export function IndustryTile({ item }: IndustryTileProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)]">
      <div className="flex items-center gap-2.5">
        <AppIcon name={item.icon} className="h-4.5 w-4.5 shrink-0 text-[var(--ink)]" />
        <h3 className="text-sm font-semibold text-[var(--ink)]">{item.name}</h3>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">{item.focus}</p>
    </div>
  );
}
