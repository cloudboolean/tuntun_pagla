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
    <div className="border-b border-[var(--line)] last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left transition-colors hover:opacity-80"
      >
        <div className="flex-1">
          {category && (
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
              {category}
            </span>
          )}
          <span className="text-sm font-medium leading-snug text-[var(--ink)] sm:text-[15px]">
            {question}
          </span>
        </div>
        <span
          aria-hidden="true"
          className={`font-display inline-block shrink-0 text-[22px] leading-none text-[var(--quiet)] transition-transform duration-200 ${
            isOpen ? "rotate-45 text-[var(--ink)]" : ""
          }`}
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 pr-8 text-xs leading-[1.9] text-[var(--quiet)] sm:text-[13px]">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
