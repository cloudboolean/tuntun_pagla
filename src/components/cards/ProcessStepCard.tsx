import type { ProcessStep } from "@/types";

interface ProcessStepCardProps {
  step: ProcessStep;
}

export function ProcessStepCard({ step }: ProcessStepCardProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span className="font-semibold text-[var(--ink)]">Step {Number(step.number)}</span>
          <span>{step.artifact}</span>
        </div>
        <h3 className="mt-4 text-base font-semibold text-[var(--ink)]">{step.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">{step.summary}</p>
      </div>
    </div>
  );
}
