import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

interface MagnetProps {
  children: ReactNode;
  className?: string;
  /** Divisor reducing pointer offset into pixel displacement (higher = subtler pull). */
  strength?: number;
  disabled?: boolean;
}

/**
 * Lightweight GPU Magnet wrapper using native CSS transforms for 60fps cursor
 * attraction on desktop fine pointers with zero external animation library cost.
 */
export function Magnet({
  children,
  className = "",
  strength = 4.5,
  disabled = false,
}: MagnetProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    if (disabled || prefersReducedMotion() || typeof window === "undefined") {
      enabledRef.current = false;
      return;
    }
    enabledRef.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const inner = innerRef.current;
    return () => {
      enabledRef.current = false;
      if (inner) {
        inner.style.transform = "";
        inner.style.transition = "";
      }
    };
  }, [disabled]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!enabledRef.current || !outer || !inner) return;
    const { left, top, width, height } = outer.getBoundingClientRect();
    const offsetX = Math.max(-10, Math.min(10, (event.clientX - (left + width / 2)) / strength));
    const offsetY = Math.max(-7, Math.min(7, (event.clientY - (top + height / 2)) / strength));
    inner.style.transition = "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)";
    inner.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const inner = innerRef.current;
    if (!enabledRef.current || !inner) return;
    inner.style.transition = "transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    inner.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${className}`}
    >
      <div ref={innerRef} className="w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
