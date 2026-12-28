import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

interface MagnetProps {
  children: ReactNode;
  className?: string;
  /** Divisor reducing pointer offset into pixel displacement (higher = subtler pull). */
  strength?: number;
  disabled?: boolean;
}

/**
 * React Bits Magnet wrapper powered by GSAP quickTo for 60fps cursor attraction
 * with spring release on desktop fine pointers.
 */
export function Magnet({
  children,
  className = "",
  strength = 4.5,
  disabled = false,
}: MagnetProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const inner = innerRef.current;
    if (!inner || disabled || prefersReducedMotion()) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    quickXRef.current = gsap.quickTo(inner, "x", { duration: 0.42, ease: "power3.out" });
    quickYRef.current = gsap.quickTo(inner, "y", { duration: 0.42, ease: "power3.out" });

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
      gsap.set(inner, { clearProps: "x,y" });
    };
  }, [disabled]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!quickXRef.current || !quickYRef.current || !outerRef.current) return;
    const { left, top, width, height } = outerRef.current.getBoundingClientRect();
    const offsetX = Math.max(-10, Math.min(10, (event.clientX - (left + width / 2)) / strength));
    const offsetY = Math.max(-7, Math.min(7, (event.clientY - (top + height / 2)) / strength));
    quickXRef.current(offsetX);
    quickYRef.current(offsetY);
  };

  const handlePointerLeave = () => {
    const inner = innerRef.current;
    if (!inner || disabled || prefersReducedMotion()) return;
    gsap.to(inner, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: "elastic.out(1, 0.42)",
      overwrite: "auto",
    });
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
