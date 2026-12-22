import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface AccordionItemProps {
  category?: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({
  category,
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div className="border-b border-[var(--border)] last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[var(--surface-subtle)] sm:px-6"
      >
        <div className="flex-1">
          {category && (
            <span className="mb-1 block text-xs font-medium text-[var(--accent)]">
              {category}
            </span>
          )}
          <span className="text-base font-medium leading-snug text-[var(--ink)]">{question}</span>
        </div>
        <ChevronDown
          className={`mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[var(--ink)]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:px-6">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
