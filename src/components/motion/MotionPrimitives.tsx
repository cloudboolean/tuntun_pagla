import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/* ==========================================================================
   1. MOTION PRIMITIVES: TextEffect (Per-Word / Per-Char Smooth Blur Reveal)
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
  const segments = per === "char" ? children.split("") : children.split(/(\s+)/);
  const MotionTag = motion[as];

  return (
    <MotionTag
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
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
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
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
   2. MOTION PRIMITIVES: TextShimmer (Subtle Luminous Editorial Glint)
   ========================================================================== */
interface TextShimmerProps {
  children: string;
  className?: string;
  duration?: number;
}

export function TextShimmer({
  children,
  className = "",
  duration = 3.2,
}: TextShimmerProps) {
  return (
    <motion.span
      initial={{ backgroundPosition: "120% center" }}
      animate={{ backgroundPosition: "-20% center" }}
      transition={{
        repeat: Infinity,
        repeatDelay: 2.4,
        duration,
        ease: "linear",
      }}
      style={
        {
          backgroundImage:
            "linear-gradient(110deg, var(--signal-text) 35%, #f5b952 48%, var(--brand) 52%, var(--signal-text) 65%)",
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
   4. MOTION PRIMITIVES: BorderTrail (Luminous Perimeter Beam)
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
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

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
        animate={{
          offsetDistance: ["0%", "100%"],
        }}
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
   5. MOTION PRIMITIVES: RotatingBlurText (Per-Character Masked Kinetic Flip)
   ========================================================================== */
interface RotatingBlurTextProps {
  phrases: readonly string[];
  intervalMs?: number;
  className?: string;
  charClassName?: string;
}

/**
 * Cycles through concise outcome phrases with a left-to-right staggered
 * per-character vertical mask & blur glide. Renders `phrases[0]` cleanly on
 * SSR and stays calmly static under `prefers-reduced-motion: reduce`.
 */
export function RotatingBlurText({
  phrases,
  intervalMs = 3200,
  className = "",
  charClassName = "",
}: RotatingBlurTextProps) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || prefersReduced || paused || phrases.length <= 1) return;
    if (typeof window !== "undefined" && prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [hydrated, prefersReduced, paused, phrases.length, intervalMs]);

  const activePhrase = phrases[index] ?? phrases[0] ?? "";

  if (!hydrated || prefersReduced) {
    return <span className={`inline-block ${className} ${charClassName}`}>{phrases[0]}</span>;
  }

  const chars = Array.from(activePhrase);

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative inline-flex max-w-full overflow-hidden py-[0.08em] -my-[0.08em] align-bottom ${className}`}
    >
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
          className="inline-flex flex-wrap whitespace-pre"
        >
          {chars.map((char, i) => (
            <motion.span
              key={`${activePhrase}-${i}`}
              variants={{
                enter: {
                  y: "105%",
                  opacity: 0,
                },
                center: {
                  y: "0%",
                  opacity: 1,
                  transition: {
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
                exit: {
                  y: "-105%",
                  opacity: 0,
                  transition: {
                    duration: 0.24,
                    ease: [0.4, 0, 0.2, 1],
                  },
                },
              }}
              className={`inline-block will-change-transform ${charClassName}`}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ==========================================================================
   6. MOTION PRIMITIVES: ScrollBlurHeading (Viewport-Triggered Word Unmask)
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
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as];

  if (prefersReduced) {
    const Tag = as;
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={line} className={i > 0 ? "block" : "block"}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  let wordOffset = 0;

  return (
    <MotionTag
      initial="hidden"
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
                          duration: 0.52,
                          delay,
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
