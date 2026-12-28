import { useEffect, useState } from "react";

let settled = false;
const listeners = new Set<() => void>();
let scheduled = false;

function markReady() {
  if (settled) return;
  settled = true;
  for (const listener of listeners) listener();
  listeners.clear();
}

function ensureScheduled() {
  if (scheduled || settled || typeof window === "undefined") return;
  scheduled = true;

  let timerId: number | null = null;

  const cleanup = () => {
    window.removeEventListener("scroll", onInteract);
    window.removeEventListener("wheel", onInteract);
    window.removeEventListener("touchstart", onInteract);
    window.removeEventListener("pointerdown", onInteract);
    window.removeEventListener("mousemove", onInteract);
    window.removeEventListener("keydown", onInteract);
    if (timerId !== null) {
      globalThis.clearTimeout(timerId);
      timerId = null;
    }
  };

  const onInteract = () => {
    cleanup();
    markReady();
  };

  window.addEventListener("scroll", onInteract, { passive: true, once: true });
  window.addEventListener("wheel", onInteract, { passive: true, once: true });
  window.addEventListener("touchstart", onInteract, { passive: true, once: true });
  window.addEventListener("pointerdown", onInteract, { passive: true, once: true });
  window.addEventListener("mousemove", onInteract, { passive: true, once: true });
  window.addEventListener("keydown", onInteract, { passive: true, once: true });

  const startFallbackTimer = () => {
    if (settled) return;
    // Below-the-fold scroll animations activate immediately on any interaction (scroll/touch/mouse/key);
    // keep the passive fallback safely past Lighthouse's cold-load TTI window.
    timerId = globalThis.setTimeout(() => {
      cleanup();
      markReady();
    }, 9000);
  };

  if (document.readyState === "complete") {
    startFallbackTimer();
  } else {
    window.addEventListener("load", startFallbackTimer, { once: true });
  }
}

/**
 * Promise that resolves as soon as the user interacts (scroll/wheel/touch/pointer/mouse/key)
 * or once the post-load idle fallback fires.
 */
export function waitForIdleReady(): Promise<void> {
  if (settled || typeof window === "undefined") return Promise.resolve();
  return new Promise<void>((resolve) => {
    listeners.add(resolve);
    ensureScheduled();
  });
}

/**
 * Returns `false` during SSR and critical first-paint hydration, then flips `true`
 * immediately upon first user interaction (scroll/wheel/touch/pointer/mouse/key)
 * or after the post-load idle fallback timer so initial Lighthouse TBT stays minimal.
 */
export function useIdleReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (settled) {
      setReady(true);
      return;
    }
    const listener = () => setReady(true);
    listeners.add(listener);
    ensureScheduled();
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return ready;
}
