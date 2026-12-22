import type { TechCategory } from "@/types";
import { TagList } from "@/components/ui/TagList";

interface TechCategoryCardProps {
  category: TechCategory;
}

export function TechCategoryCard({ category }: TechCategoryCardProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div>
        <h3 className="text-base font-semibold text-[var(--ink)]">{category.title}</h3>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">{category.subtitle}</p>
        <div className="mt-5">
          <TagList items={category.items} />
        </div>
      </div>
    </div>
  );
}
