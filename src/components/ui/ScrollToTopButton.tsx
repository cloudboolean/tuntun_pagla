import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";

export function ScrollToTopButton() {
  const show = useScrolled(420);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[var(--inverted-bg)] hover:text-[var(--inverted-ink)]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
