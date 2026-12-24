import { logoSources } from "@/utils/responsiveImages";
import type { NormalTestimonialAuthor } from "@/types";

interface ClientWordmarkItemProps {
  client: NormalTestimonialAuthor;
}

export function ClientWordmarkItem({ client }: ClientWordmarkItemProps) {
  return (
    <div className="flex items-center gap-3.5 rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] px-3.5 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)] hover:shadow-[3px_3px_0_var(--signal)]">
      <div className="logo-plate flex h-14 aspect-[20/11] shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--logo-border)]">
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
    </div>
  );
}
