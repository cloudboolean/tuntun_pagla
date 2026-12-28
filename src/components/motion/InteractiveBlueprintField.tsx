import { useEffect, useRef } from "react";
import { useIdleReady } from "@/hooks/useIdleReady";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * ThreeUI-inspired lightweight procedural blueprint field: draws a subtle
 * architectural dot matrix and cobalt ambient halo on desktop fine pointers
 * after browser idle, skipping canvas work entirely on mobile/touch viewports.
 */
export function InteractiveBlueprintField() {
  const idleReady = useIdleReady();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!idleReady) return;
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let visible = true;
    let cachedRect: DOMRect | null = null;

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    const updateRect = () => {
      cachedRect = canvas.getBoundingClientRect();
    };

    const resize = () => {
      updateRect();
      width = cachedRect?.width ?? 0;
      height = cachedRect?.height ?? 0;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft right-side cobalt architectural light bloom matching the wireframe
      const rightGlow = ctx.createRadialGradient(
        width * 0.78,
        height * 0.44,
        10,
        width * 0.78,
        height * 0.44,
        Math.max(width * 0.48, 360)
      );
      rightGlow.addColorStop(0, "rgba(37, 99, 235, 0.085)");
      rightGlow.addColorStop(0.55, "rgba(59, 130, 246, 0.035)");
      rightGlow.addColorStop(1, "rgba(252, 251, 248, 0)");
      ctx.fillStyle = rightGlow;
      ctx.fillRect(0, 0, width, height);

      // Warm subtle left-top studio ivory sheen
      const leftGlow = ctx.createRadialGradient(
        width * 0.14,
        height * 0.18,
        10,
        width * 0.14,
        height * 0.18,
        Math.max(width * 0.36, 260)
      );
      leftGlow.addColorStop(0, "rgba(201, 130, 30, 0.055)");
      leftGlow.addColorStop(1, "rgba(252, 251, 248, 0)");
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, width, height);

      // Pointer reactive cobalt aura
      if (pointer.active && !reduced) {
        const cursorGlow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          210
        );
        cursorGlow.addColorStop(0, "rgba(37, 99, 235, 0.09)");
        cursorGlow.addColorStop(0.55, "rgba(37, 99, 235, 0.03)");
        cursorGlow.addColorStop(1, "rgba(37, 99, 235, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // Precision blueprint dot field concentrated gently across right visual stage
      const spacing = 26;
      const influence = 155;
      const startX = width > 900 ? Math.floor((width * 0.42) / spacing) * spacing : 16;

      for (let gx = startX; gx < width; gx += spacing) {
        // Horizontal fade from left into right stage
        const fadeX = width > 900 ? Math.min(1, Math.max(0, (gx - width * 0.42) / (width * 0.24))) : 0.45;
        if (fadeX <= 0.02) continue;

        for (let gy = 18; gy < height - 10; gy += spacing) {
          let drawX = gx;
          let drawY = gy;
          let radius = 1;
          let alpha = 0.11 * fadeX;
          let isLit = false;

          if (pointer.active && !reduced) {
            const dx = pointer.x - gx;
            const dy = pointer.y - gy;
            const distSq = dx * dx + dy * dy;
            if (distSq < influence * influence) {
              const dist = Math.sqrt(distSq);
              const t = 1 - dist / influence;
              const smoothT = t * t;
              drawX = gx + dx * smoothT * 0.08;
              drawY = gy + dy * smoothT * 0.08;
              radius = 1 + smoothT * 1.35;
              alpha = Math.min(0.65, alpha + smoothT * 0.48);
              isLit = smoothT > 0.12;
            }
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fillStyle = isLit
            ? `rgba(37, 99, 235, ${alpha.toFixed(3)})`
            : `rgba(15, 23, 42, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    const tick = () => {
      if (!visible) {
        rafId = 0;
        return;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      drawFrame();

      const settled =
        Math.abs(pointer.targetX - pointer.x) < 0.45 &&
        Math.abs(pointer.targetY - pointer.y) < 0.45;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        rafId = 0;
      }
    };

    const kickLoop = () => {
      if (!rafId && visible && !reduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!finePointer || reduced || !visible) return;
      const rect = cachedRect ?? canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside) {
        pointer.targetX = event.clientX - rect.left;
        pointer.targetY = event.clientY - rect.top;
        if (!pointer.active) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
          pointer.active = true;
          drawFrame();
        }
        kickLoop();
      } else if (pointer.active) {
        pointer.active = false;
        drawFrame();
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              visible = entries.some((e) => e.isIntersecting);
              if (visible) {
                updateRect();
                drawFrame();
              }
            },
            { threshold: 0.05 }
          )
        : null;

    observer?.observe(canvas);
    resize();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateRect, { passive: true });
    if (finePointer && !reduced) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [idleReady]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
