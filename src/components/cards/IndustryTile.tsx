import type { IndustryItem } from "@/types";
import { AppIcon } from "@/components/ui/AppIcon";

interface IndustryTileProps {
  item: IndustryItem;
}

export function IndustryTile({ item }: IndustryTileProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-5 transition-colors hover:border-[var(--ink)]">
      <div className="flex items-center gap-2.5">
        <AppIcon name={item.icon} className="h-4 w-4 shrink-0 text-[var(--ink)]" strokeWidth={1.6} />
        <h3 className="text-sm font-semibold text-[var(--ink)]">{item.name}</h3>
      </div>
      <p className="mt-3 text-xs leading-[1.8] text-[var(--quiet)]">{item.focus}</p>
    </div>
  );
}
