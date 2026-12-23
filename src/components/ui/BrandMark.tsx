import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/data/site";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  showSubLabel?: boolean;
  hideSubLabelOnMobile?: boolean;
  onClick?: () => void;
}

export function BrandMark({
  size = "md",
  showSubLabel = false,
  hideSubLabelOnMobile = false,
  onClick,
}: BrandMarkProps) {
  const imgClass =
    size === "lg"
      ? "h-8 w-8 min-[380px]:h-9 min-[380px]:w-9"
      : size === "sm"
      ? "h-7 w-7"
      : "h-6 w-6 min-[360px]:h-7 min-[360px]:w-7 sm:h-8 sm:w-8";

  const wordmarkClass =
    size === "lg"
      ? "text-[21px] min-[380px]:text-2xl sm:text-[32px]"
      : size === "sm"
      ? "text-lg"
      : "truncate text-[17px] min-[360px]:text-xl sm:text-[23px]";

  const subLabelClass = size === "lg" ? "text-xs" : "text-[11px]";

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex min-w-0 max-w-full shrink items-center gap-2 sm:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]"
      aria-label={`${SITE_CONFIG.brandName} home`}
    >
      <span className="relative inline-flex shrink-0">
        <img
          src={SITE_CONFIG.logoPath}
          alt="CloudBoolean logo"
          className={`${imgClass} object-contain`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute font-sans font-bold leading-none tracking-tight text-[var(--ink)] ${
            size === "lg"
              ? "-right-1.5 -top-1 text-[8px]"
              : "-right-1 -top-1 text-[7px] sm:text-[7.5px]"
          }`}
        >
          TM
        </span>
      </span>
      <span
        className={`inline-flex min-w-0 items-baseline gap-1.5 leading-none ${
          size === "lg" ? "flex-wrap" : "whitespace-nowrap"
        }`}
      >
        <span
          className={`font-display font-medium tracking-[-0.04em] text-[var(--ink)] ${wordmarkClass}`}
        >
          CloudBoolean
        </span>
        {showSubLabel && (
          <span
            className={`font-medium tracking-[-0.01em] text-[var(--quiet)] ${subLabelClass} ${
              hideSubLabelOnMobile ? "hidden min-[480px]:inline" : ""
            }`}
          >
            Technology
          </span>
        )}
      </span>
    </Link>
  );
}
