import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/data/site";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  showSubLabel?: boolean;
  onClick?: () => void;
}

export function BrandMark({ size = "md", showSubLabel = false, onClick }: BrandMarkProps) {
  const imgClass =
    size === "lg" ? "h-9 w-9" : size === "sm" ? "h-7 w-7" : "h-7 w-7 sm:h-8 sm:w-8";

  const wordmarkClass =
    size === "lg"
      ? "text-2xl sm:text-[32px]"
      : size === "sm"
      ? "text-lg"
      : "text-xl sm:text-[23px]";

  const subLabelClass = size === "lg" ? "text-xs" : "text-[11px]";

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]"
      aria-label={`${SITE_CONFIG.brandName} home`}
    >
      <img
        src={SITE_CONFIG.logoPath}
        alt="CloudBoolean logo"
        className={`${imgClass} shrink-0 object-contain`}
      />
      <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap leading-none">
        <span
          className={`font-display font-medium tracking-[-0.04em] text-[var(--ink)] ${wordmarkClass}`}
        >
          CloudBoolean
        </span>
        {showSubLabel && (
          <span
            className={`font-medium tracking-[-0.01em] text-[var(--quiet)] ${subLabelClass}`}
          >
            Technology
          </span>
        )}
      </span>
    </Link>
  );
}
