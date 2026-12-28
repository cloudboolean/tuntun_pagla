import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/data/site";
import { assetUrl } from "@/utils/assetUrl";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  showSubLabel?: boolean;
  onClick?: () => void;
}

export function BrandMark({
  size = "md",
  showSubLabel = false,
  onClick,
}: BrandMarkProps) {
  const imgClass =
    size === "lg"
      ? "h-8 w-8 min-[380px]:h-9 min-[380px]:w-9"
      : size === "sm"
      ? "h-7 w-7"
      : "h-5 w-5 min-[360px]:h-6 min-[360px]:w-6 sm:h-8 sm:w-8";

  const wordmarkClass =
    size === "lg"
      ? "text-[20px] min-[380px]:text-2xl sm:text-[32px]"
      : size === "sm"
      ? "text-lg"
      : "text-[14.5px] min-[360px]:text-[16.5px] min-[400px]:text-[18.5px] sm:text-[21px] lg:text-[20px] xl:text-[23px]";

  const subLabelClass =
    size === "lg"
      ? "text-xs"
      : "text-[9px] min-[360px]:text-[10px] sm:text-[11px]";

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex min-w-0 max-w-full shrink-0 items-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]"
    >
      <picture className="shrink-0">
        <source srcSet={assetUrl("assets/images/logo-96.webp")} type="image/webp" />
        <img
          src={SITE_CONFIG.logoPath}
          width={310}
          height={360}
          alt=""
          aria-hidden="true"
          decoding="async"
          className={`${imgClass} brand-logo-mark shrink-0 object-contain`}
        />
      </picture>
      <span
        className={`inline-flex min-w-0 items-baseline gap-1 min-[360px]:gap-1.5 leading-none ${
          size === "lg" ? "flex-wrap" : "whitespace-nowrap"
        }`}
      >
        <span
          className={`font-display font-medium tracking-[-0.04em] text-[var(--ink)] ${wordmarkClass}`}
        >
          CloudBoolean
          <span
            aria-hidden="true"
            className="relative -top-[0.16em] ml-[1px] font-sans text-[0.68em] font-semibold leading-none tracking-normal text-[var(--ink)]"
          >
            ™
          </span>
        </span>
        {showSubLabel && (
          <span
            className={`font-medium tracking-[-0.01em] text-[var(--quiet)] ${
              size === "md" ? "hidden min-[375px]:inline lg:hidden min-[1140px]:inline " : ""
            }${subLabelClass}`}
          >
            Technology
          </span>
        )}
        <span className="sr-only"> home</span>
      </span>
    </Link>
  );
}
