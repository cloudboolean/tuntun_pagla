import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/data/site";

interface BrandMarkProps {
  size?: "sm" | "md";
  inverted?: boolean;
  showSubLabel?: boolean;
  onClick?: () => void;
}

export function BrandMark({
  size = "md",
  inverted = false,
  showSubLabel = false,
  onClick,
}: BrandMarkProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex items-center gap-2 sm:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]"
      aria-label={`${SITE_CONFIG.brandName} home`}
    >
      <img
        src={SITE_CONFIG.logoPath}
        alt="CloudBoolean logo"
        className={`shrink-0 object-contain ${
          size === "sm" ? "h-7 w-7" : "h-7 w-7 sm:h-8 sm:w-8"
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-tight ${
            size === "sm" ? "text-base" : "text-base sm:text-lg"
          } ${inverted ? "text-[var(--inverted-ink)]" : "text-[var(--ink)]"}`}
        >
          CloudBoolean
        </span>
        {showSubLabel && (
          <span
            className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] ${
              inverted ? "opacity-60" : "text-[var(--ink-muted)]"
            }`}
          >
            Technology
          </span>
        )}
      </span>
    </Link>
  );
}
