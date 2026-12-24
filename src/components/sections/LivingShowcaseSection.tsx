import { studioPhoto } from "@/utils/responsiveImages";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { assetUrl } from "@/utils/assetUrl";

const LIVING_POINTS = [
  {
    code: "01",
    title: "Senior engineers directly on every build",
    detail: "No hand-offs to junior pools after kickoff — direct daily visibility.",
  },
  {
    code: "02",
    title: "Predictable two-week sprint cadence",
    detail: "Live staging deployments, shared issue boards, and milestone clarity.",
  },
  {
    code: "03",
    title: "NDAs, IP assignment & 90-day warranty",
    detail: "OWASP security hardening and full IP assignment upon milestone settlement.",
  },
];

export function LivingShowcaseSection() {
  return (
    <section className="grid border-b border-[var(--line)] bg-[var(--paper-split)] lg:grid-cols-2">
      {/* Left Full-Bleed Warm Studio Photo */}
      <div className="relative min-h-[340px] overflow-hidden border-b border-[var(--line)] bg-[var(--plane)] lg:min-h-[540px] lg:border-b-0 lg:border-r">
        <img
          src={assetUrl("assets/images/aura-studio.jpg")}
          srcSet={studioPhoto("aura-studio")}
          sizes="(min-width: 1024px) 50vw, 100vw"
          width={1152}
          height={864}
          alt="Minimal architectural studio workspace in warm oak and linen"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1b1815]/60 to-transparent"
        />
        <div className="absolute bottom-5 left-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-white sm:left-8">
          ENGINEERED FOR LONGEVITY
        </div>
      </div>

      {/* Right Numbered Editorial Copy */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-[10%] lg:py-16">
        <Eyebrow label="Less complexity. More leverage." />
        <h2 className="font-display mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[42px]">
          Quietly reliable.
          <br />
          Built to scale.
        </h2>
        <p className="mt-4 max-w-sm text-[13px] leading-[1.9] text-[var(--quiet)] sm:text-sm">
          Software shouldn’t feel fragile after launch. We replace scattered spreadsheets and rigid
          templates with structured systems your team trusts every day.
        </p>

        <div className="mt-8 space-y-4">
          {LIVING_POINTS.map((item) => (
            <div key={item.code} className="border-t border-[var(--line-strong)] pt-4">
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-semibold text-[var(--signal-text)]">{item.code}</span>
                <div>
                  <h3 className="text-[13px] font-semibold text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--quiet)]">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            to="/about/"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)] underline-offset-[5px] hover:underline"
          >
            <span>Explore our process &amp; values</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
