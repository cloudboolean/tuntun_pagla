import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "inverted" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  rightMeta?: ReactNode;
  arrowChip?: boolean;
  variant?: Variant;
  size?: Size;
  className?: string;
}

type ButtonProps = BaseProps &
  (
    | { to: string; href?: never; type?: never; onClick?: () => void; disabled?: never }
    | {
        href: string;
        to?: never;
        type?: never;
        onClick?: () => void;
        disabled?: never;
        target?: string;
        rel?: string;
      }
    | {
        to?: never;
        href?: never;
        type?: "button" | "submit" | "reset";
        onClick?: () => void;
        disabled?: boolean;
      }
  );

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "aura-btn aura-btn-dark",
  secondary: "aura-btn aura-btn-outline",
  inverted: "aura-btn aura-btn-light",
  ghost:
    "inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)] underline-offset-[5px] hover:underline cursor-pointer",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-4 py-2.5 min-h-[38px]",
  md: "px-5 py-3 min-h-[44px]",
  lg: "px-6 py-3.5 min-h-[48px]",
};

export function ActionButton(props: ButtonProps) {
  const {
    children,
    rightMeta,
    arrowChip = false,
    variant = "primary",
    size = "md",
    className = "",
  } = props;
  const paddingClass = variant === "ghost" ? "" : SIZE_CLASSES[size];
  const classes = `${VARIANT_CLASSES[variant]} ${paddingClass} gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed ${className}`;

  const animatedLabel =
    variant === "ghost" ? (
      children
    ) : (
      <span className="cb-roll-text">
        <span className="cb-roll-primary">{children}</span>
        <span aria-hidden="true" className="cb-roll-clone">
          {children}
        </span>
      </span>
    );

  const chipElement =
    arrowChip && variant !== "ghost" ? (
      <span
        aria-hidden="true"
        className={`cb-arrow-disc -mr-1.5 ${
          variant === "primary"
            ? "bg-white text-[var(--ink)]"
            : variant === "inverted"
              ? "bg-[var(--dark-plane)] text-white"
              : "bg-[var(--ink)] text-white"
        }`}
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    ) : null;

  const content = rightMeta ? (
    <>
      {animatedLabel}
      <span
        aria-hidden="true"
        className={`h-4 w-px ${
          variant === "primary" ? "bg-[var(--btn-divider-light)]" : "bg-[var(--line-strong)]"
        }`}
      />
      <span className="inline-flex items-center gap-1.5 font-medium opacity-90">{rightMeta}</span>
      {chipElement}
    </>
  ) : (
    <>
      {animatedLabel}
      {chipElement}
    </>
  );

  if ("to" in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  if ("href" in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
