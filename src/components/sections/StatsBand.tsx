import { STATS_METRICS } from "@/data/company";
import { Container } from "@/components/ui/Container";
import { StatCell } from "@/components/ui/StatCell";

export function StatsBand() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface)] py-10 text-[var(--ink)]">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS_METRICS.map((metric) => (
            <StatCell key={metric.id} metric={metric} />
          ))}
        </div>
      </Container>
    </section>
  );
}
