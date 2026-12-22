import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost" | "inverted";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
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
  primary:
    "bg-[var(--inverted-bg)] text-[var(--inverted-ink)] border border-[var(--inverted-bg)] hover:opacity-90",
  secondary:
    "bg-[var(--surface)] text-[var(--ink)] border border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]",
  ghost:
    "bg-transparent text-[var(--ink-secondary)] border border-transparent hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]",
  inverted:
    "bg-[var(--bg)] text-[var(--ink)] border border-[var(--bg)] hover:opacity-90",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
};

export function ActionButton(props: ButtonProps) {
  const { children, variant = "primary", size = "md", className = "" } = props;
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]";
  const classes = `${base} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ("to" in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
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
        {children}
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
      {children}
    </button>
  );
}
