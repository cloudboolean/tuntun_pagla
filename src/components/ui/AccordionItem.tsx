import { motion } from "motion/react";
import { useId } from "react";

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
  const panelId = useId();
  return (
    <div className="border-b border-[var(--line)] last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-controls={panelId}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left transition-colors hover:opacity-80"
      >
        <span className="flex-1">
          {category && (
            <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--signal-text)]">
              {category}
            </span>
          )}
          <span className="text-sm font-medium leading-snug text-[var(--ink)] sm:text-[15px]">
            {question}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`font-display inline-block shrink-0 text-[22px] leading-none text-[var(--quiet)] transition-transform duration-200 ${
            isOpen ? "rotate-45 text-[var(--ink)]" : ""
          }`}
        >
          +
        </span>
      </button>

      <motion.div
        id={panelId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <div className="pb-5 pr-8 text-xs leading-[1.9] text-[var(--quiet)] sm:text-[13px]">
          {answer}
        </div>
      </motion.div>
    </div>
  );
}
