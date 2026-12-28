import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  enableRipple?: boolean;
  as?: "div" | "article";
}

/**
 * React Bits SpotlightCard / Magic Bento surface: illuminates cards with a soft
 * pointer-following radial wash and optional click wave without wrapping children
 * in an extra flex-breaking container.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(209, 131, 27, 0.13)",
  enableRipple = false,
  as: Component = "div",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el || typeof window === "undefined") return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      el.style.setProperty("--spot-color", spotlightColor);
      el.style.setProperty("--spot-opacity", "1");
    },
    [spotlightColor]
  );

  const handleMouseLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
  }, []);

  const handleClick = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!enableRipple) return;
      const el = cardRef.current;
      if (!el || typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const maxDist = Math.max(
        Math.hypot(x, y),
        Math.hypot(rect.width - x, y),
        Math.hypot(x, rect.height - y),
        Math.hypot(rect.width - x, rect.height - y)
      );

      const ripple = document.createElement("span");
      ripple.className = "cb-spotlight-ripple";
      ripple.style.width = `${maxDist * 2}px`;
      ripple.style.height = `${maxDist * 2}px`;
      ripple.style.left = `${x - maxDist}px`;
      ripple.style.top = `${y - maxDist}px`;
      el.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    },
    [enableRipple]
  );

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={enableRipple ? handleClick : undefined}
      className={`cb-spotlight-card relative overflow-hidden ${className}`}
    >
      <span aria-hidden="true" className="cb-spotlight-glow" />
      {children}
    </Component>
  );
}
