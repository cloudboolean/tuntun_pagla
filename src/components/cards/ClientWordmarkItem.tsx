import { SpotlightCard } from "@/components/motion/SpotlightCard";
import type { NormalTestimonialAuthor } from "@/types";
import { logoSources } from "@/utils/responsiveImages";

interface ClientWordmarkItemProps {
  client: NormalTestimonialAuthor;
}

export function ClientWordmarkItem({ client }: ClientWordmarkItemProps) {
  return (
    <SpotlightCard
      enableRipple
      spotlightColor="rgba(37, 99, 235, 0.1)"
      className="flex items-center gap-3.5 rounded-xl border border-[var(--line)] bg-white px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)]/55 hover:shadow-[0_14px_30px_-16px_rgba(37,99,235,0.28)]"
    >
      <div className="logo-plate flex h-14 aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--logo-border)]">
        <img
          src={client.logo}
          srcSet={logoSources(client.logo)}
          sizes="102px"
          width={800}
          height={440}
          alt={`${client.company} logo`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-[var(--ink)]">{client.company}</div>
        <div className="truncate text-xs text-[var(--quiet)]">{client.sector}</div>
      </div>
    </SpotlightCard>
  );
}
