import { m, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useHydrated } from "@/hooks/useHydratedSearchParams";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

// Server output and the first render are visible. Only prepare offscreen
// sections for a scroll reveal. Never hide content already painted by the browser.
function useEntrance(immediate: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const [waiting, setWaiting] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (immediate || reduced || !node || !window.IntersectionObserver) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    setWaiting(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setWaiting(false);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, reduced]);

  return {
    ref,
    initial: hydrated && !reduced ? "hidden" : "visible",
    animate: waiting && !reduced ? "hidden" : "visible",
  };
}

export function Reveal({ children, delay = 0, immediate = false, className = "" }: RevealProps) {
  const entrance = useEntrance(immediate);
  return (
    <m.div
      {...entrance}
      variants={{
        hidden: { opacity: 0.92, y: immediate ? 8 : 10, transition: { duration: 0 } },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: immediate ? 0.36 : 0.42, delay, ease: EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function RevealGroup({ children, immediate = false, className = "" }: Omit<RevealProps, "delay">) {
  const entrance = useEntrance(immediate);
  return (
    <m.div
      {...entrance}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.045 } } }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      variants={{
        hidden: { opacity: 0.92, y: 8, transition: { duration: 0 } },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.3, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
