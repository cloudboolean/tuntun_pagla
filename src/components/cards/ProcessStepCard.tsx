import type { ProcessStep } from "@/types";

interface ProcessStepCardProps {
  step: ProcessStep;
}

export function ProcessStepCard({ step }: ProcessStepCardProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] p-6">
      <div>
        <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.14em]">
          <span className="text-[var(--signal-text)]">{step.number}</span>
          <span className="text-[var(--quiet)]">{step.artifact}</span>
        </div>
        <h3 className="font-display mt-4 text-xl font-normal tracking-[-0.02em] text-[var(--ink)]">
          {step.title}
        </h3>
        <p className="mt-2 text-xs leading-[1.85] text-[var(--quiet)]">{step.summary}</p>
      </div>
    </div>
  );
}
