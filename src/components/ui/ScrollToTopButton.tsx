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
      className="aura-btn aura-btn-outline fixed bottom-6 right-6 z-40 h-10 w-10 !bg-[var(--paper-card)] shadow-[3px_3px_0_var(--line)] hover:!bg-[var(--plane)]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
