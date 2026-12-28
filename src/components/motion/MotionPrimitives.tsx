import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useHydrated } from "@/hooks/useHydratedSearchParams";
import { prefersReducedMotion } from "@/lib/gsap";

/* ==========================================================================
   1. MOTION PRIMITIVES: TextEffect (Per-Word Smooth Mask Reveal)
   ========================================================================== */
interface TextEffectProps {
  children: string;
  per?: "word" | "char";
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "p" | "h2" | "h3" | "span";
}

export function TextEffect({
  children,
  per = "word",
  className = "",
  delay = 0,
  stagger = 0.035,
  as = "p",
}: TextEffectProps) {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const reduced = hydrated && Boolean(prefersReduced);
  const segments = per === "char" ? children.split("") : children.split(/(\s+)/);
  const MotionTag = motion[as];

  return (
    <MotionTag
      initial={hydrated && !reduced ? "hidden" : false}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: reduced ? 0 : delay,
            staggerChildren: reduced ? 0 : stagger,
          },
        },
      }}
      className={className}
    >
      {segments.map((segment, index) => {
        if (/^\s+$/.test(segment)) {
          return <span key={`ws-${index}`}>{segment}</span>;
        }
        return (
          <motion.span
            key={`${segment}-${index}`}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="inline-block will-change-transform"
          >
            {segment}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}

/* ==========================================================================
   2. MOTION PRIMITIVES: TextShimmer (High-Contrast Editorial Glint, >= 5.5:1)
   ========================================================================== */
interface TextShimmerProps {
  children: string;
  className?: string;
  duration?: number;
}

export function TextShimmer({
  children,
  className = "",
  duration = 3.4,
}: TextShimmerProps) {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const reduced = hydrated && Boolean(prefersReduced);

  if (reduced) {
    return <span className={`inline-block text-[var(--signal-text)] ${className}`}>{children}</span>;
  }

  return (
    <motion.span
      initial={false}
      animate={hydrated ? { backgroundPosition: ["120% center", "-20% center"] } : undefined}
      transition={{
        repeat: Infinity,
        repeatDelay: 2.8,
        duration,
        ease: "linear",
      }}
      style={
        {
          backgroundImage:
            "linear-gradient(110deg, #7c3f05 32%, #9a4f06 46%, #1d4ed8 54%, #7c3f05 68%)",
          backgroundSize: "240% 100%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        } as CSSProperties
      }
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}

/* ==========================================================================
   3. MOTION PRIMITIVES: TextScramble (Tactile Technical Character Decode)
   ========================================================================== */
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·";

interface TextScrambleProps {
  children: string;
  className?: string;
  trigger?: boolean;
}

export function TextScramble({
  children,
  className = "",
  trigger = false,
}: TextScrambleProps) {
  const [display, setDisplay] = useState(children);
  const frameRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) {
      setDisplay(children);
      return;
    }
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);

    let step = 0;
    const totalSteps = Math.max(10, children.length * 2);

    const animate = () => {
      step += 1;
      const progress = step / totalSteps;
      const revealedCount = Math.floor(progress * children.length);

      let next = "";
      for (let i = 0; i < children.length; i++) {
        const ch = children[i];
        if (ch === " " || i < revealedCount) {
          next += ch;
        } else {
          next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      setDisplay(next);

      if (step < totalSteps) {
        frameRef.current = window.requestAnimationFrame(animate);
      } else {
        setDisplay(children);
        frameRef.current = null;
      }
    };

    frameRef.current = window.requestAnimationFrame(animate);
  }, [children]);

  useEffect(() => {
    if (trigger) runScramble();
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, [trigger, runScramble]);

  return (
    <span
      onMouseEnter={runScramble}
      className={`inline-block tabular-nums ${className}`}
    >
      {display}
    </span>
  );
}

/* ==========================================================================
   4. MOTION PRIMITIVES: BorderTrail (Hydration-Safe Luminous Perimeter Beam)
   ========================================================================== */
interface BorderTrailProps {
  className?: string;
  size?: number;
  duration?: number;
}

export function BorderTrail({
  className = "bg-gradient-to-r from-transparent via-[var(--brand)] to-blue-300",
  size = 96,
  duration = 6,
}: BorderTrailProps) {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();

  // Keep SSR and initial hydration DOM identical to avoid React error #418;
  // only disable after hydration completes when reduced motion is enabled.
  if (hydrated && prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
    >
      <motion.div
        className={`absolute aspect-square will-change-transform ${className}`}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
        }}
        animate={hydrated ? { offsetDistance: ["0%", "100%"] } : undefined}
        transition={{
          repeat: Infinity,
          duration,
          ease: "linear",
        }}
      />
    </div>
  );
}

/* ==========================================================================
   5. MOTION PRIMITIVES: RotatingBlurText (Zero-Shift Word-Safe Kinetic Flip)
   ========================================================================== */
interface RotatingBlurTextProps {
  phrases: readonly string[];
  intervalMs?: number;
  className?: string;
  charClassName?: string;
}

/**
 * Cycles through concise outcome phrases inside a height-locked CSS Grid stack
 * (using the longest phrase as an invisible structural sizer) with word-grouped
 * character spans so punctuation never orphans onto a separate line and buttons
 * below never shift by even 1 px at any viewport width.
 */
export function RotatingBlurText({
  phrases,
  intervalMs = 3400,
  className = "",
  charClassName = "",
}: RotatingBlurTextProps) {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const reduced = hydrated && Boolean(prefersReduced);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const longestPhrase = useMemo(
    () => phrases.reduce((best, curr) => (curr.length > best.length ? curr : best), phrases[0] ?? ""),
    [phrases]
  );

  useEffect(() => {
    if (!hydrated || reduced || paused || phrases.length <= 1) return;
    if (typeof window !== "undefined" && prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [hydrated, reduced, paused, phrases.length, intervalMs]);

  const activePhrase = reduced ? (phrases[0] ?? "") : (phrases[index] ?? phrases[0] ?? "");
  const words = activePhrase.split(" ");

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative inline-grid max-w-full align-bottom ${className}`}
    >
      {/* Structural height/width sizer keeps layout 100% locked across all rotating phrases */}
      <span
        aria-hidden="true"
        className="pointer-events-none invisible col-start-1 row-start-1 select-none"
      >
        {longestPhrase}
      </span>

      <span className="col-start-1 row-start-1 overflow-hidden py-[0.08em] -my-[0.08em]">
        {!hydrated || reduced ? (
          <span className={`inline-block ${charClassName}`}>{phrases[0]}</span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activePhrase}
              initial="enter"
              animate="center"
              exit="exit"
              variants={{
                enter: {},
                center: {
                  transition: { staggerChildren: 0.018 },
                },
                exit: {
                  transition: { staggerChildren: 0.012 },
                },
              }}
              className="inline-flex flex-wrap items-baseline"
            >
              {words.map((word, wordIdx) => (
                <span
                  key={`${activePhrase}-w-${wordIdx}`}
                  className="inline-flex whitespace-nowrap"
                >
                  {Array.from(word).map((char, charIdx) => (
                    <motion.span
                      key={`${activePhrase}-${wordIdx}-${charIdx}`}
                      variants={{
                        enter: { y: "105%", opacity: 0 },
                        center: {
                          y: "0%",
                          opacity: 1,
                          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                        },
                        exit: {
                          y: "-105%",
                          opacity: 0,
                          transition: { duration: 0.22, ease: [0.4, 0, 0.2, 1] },
                        },
                      }}
                      className={`inline-block will-change-transform ${charClassName}`}
                    >
                      {char}
                    </motion.span>
                  ))}
                  {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
                </span>
              ))}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}

/* ==========================================================================
   6. MOTION PRIMITIVES: ScrollBlurHeading (Hydration-Safe Viewport Word Unmask)
   ========================================================================== */
interface ScrollBlurHeadingProps {
  lines: readonly string[];
  className?: string;
  as?: "h2" | "h3" | "p";
}

export function ScrollBlurHeading({
  lines,
  className = "",
  as = "h2",
}: ScrollBlurHeadingProps) {
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const shouldAnimate = hydrated && !prefersReduced;
  const MotionTag = motion[as];

  let wordOffset = 0;

  return (
    <MotionTag
      initial={shouldAnimate ? "hidden" : false}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className={className}
    >
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <span key={`${line}-${lineIdx}`} className="block">
            {words.map((word, wIdx) => {
              const delay = wordOffset * 0.055;
              wordOffset += 1;
              return (
                <span
                  key={`${word}-${lineIdx}-${wIdx}`}
                  className="inline-block overflow-hidden py-[0.06em] -my-[0.06em] align-bottom"
                >
                  <motion.span
                    variants={{
                      hidden: { y: "95%", opacity: 0 },
                      visible: {
                        y: "0%",
                        opacity: 1,
                        transition: {
                          duration: shouldAnimate ? 0.5 : 0,
                          delay: shouldAnimate ? delay : 0,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    className="inline-block will-change-transform"
                  >
                    {word}
                    {wIdx < words.length - 1 ? "\u00A0" : ""}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </MotionTag>
  );
}
