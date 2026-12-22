import { TagPill } from "./TagPill";

interface TagListProps {
  items: string[];
  variant?: "default" | "subtle";
  limit?: number;
}

export function TagList({ items, variant = "default", limit }: TagListProps) {
  const visible = limit ? items.slice(0, limit) : items;
  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((item) => (
        <TagPill key={item} label={item} variant={variant} />
      ))}
    </div>
  );
}
