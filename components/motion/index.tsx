"use client";

/**
 * Motion primitives library — Lexora AI
 * Curated subset: FadeUp, StaggerChildren, TextReveal, MagneticButton,
 * CardTiltLayer, NumberCounter, Marquee.
 * Designed for the mono-hairline editorial palette (light theme).
 */

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  useRef,
  useEffect,
  useState,
  Children,
  cloneElement,
  isValidElement,
  type ReactNode,
  type CSSProperties,
  type HTMLAttributes,
  type AnchorHTMLAttributes,
} from "react";

// ============================================================
// FadeUp + StaggerChildren — workhorse reveal
// ============================================================
type FadeUpProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
};
export function FadeUp({
  children,
  className,
  delay = 0,
  distance = 24,
  duration = 0.7,
}: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: distance }}
      animate={
        inView
          ? reduce
            ? { opacity: 1 }
            : { opacity: 1, y: 0 }
          : {}
      }
      transition={{ delay, duration, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type StaggerChildrenProps = {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  initialDelay?: number;
  distance?: number;
};
export function StaggerChildren({
  children,
  className,
  staggerDelay = 0.08,
  initialDelay = 0,
  distance = 18,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const arr = Children.toArray(children);
  return (
    <div ref={ref} className={className}>
      {arr.map((child, i) => (
        <motion.div
          key={i}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: distance }}
          animate={inView ? (reduce ? { opacity: 1 } : { opacity: 1, y: 0 }) : {}}
          transition={{
            delay: initialDelay + i * staggerDelay,
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

// ============================================================
// TextReveal — word-by-word entrance for hero / section H2s
// ============================================================
type TextRevealProps = {
  children: string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  stagger?: number;
  delay?: number;
};
export function TextReveal({
  children,
  as = "h2",
  className,
  stagger = 0.07,
  delay = 0,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const words = children.split(" ");
  const Component = as as any;

  return (
    <Component ref={ref} className={className} aria-label={children}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-baseline"
          style={{ paddingBottom: "0.05em" }}
        >
          <motion.span
            initial={reduce ? { opacity: 0 } : { y: "100%" }}
            animate={inView ? (reduce ? { opacity: 1 } : { y: "0%" }) : {}}
            transition={{
              delay: delay + i * stagger,
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {word}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

// ============================================================
// MagneticButton — subtle cursor magnetism on the primary CTA
// ============================================================
type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
} & (
  | ({ as: "a" } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ as?: "button" } & React.ButtonHTMLAttributes<HTMLButtonElement>)
);

export function MagneticButton({
  children,
  className,
  strength = 12,
  as,
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  function onMove(e: React.PointerEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    ref.current.style.transform = `translate(${(x / r.width) * strength}px, ${(y / r.height) * strength}px)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  }

  const props = {
    ref: ref as any,
    className,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    style: { transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)" },
    ...rest,
  };

  if (as === "a") return <a {...(props as any)}>{children}</a>;
  return <button {...(props as any)}>{children}</button>;
}

// ============================================================
// CardTiltLayer — 3D tilt on hover for card grids
// ============================================================
export function CardTiltLayer({
  children,
  className,
  intensity = 6,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  function onMove(e: React.PointerEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1000px) rotateY(${px * intensity}deg) rotateX(${-py * intensity}deg)`;
  }
  function onLeave() {
    if (ref.current)
      ref.current.style.transform =
        "perspective(1000px) rotateY(0deg) rotateX(0deg)";
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ transition: "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      className={className}
    >
      {children}
    </div>
  );
}

// ============================================================
// NumberCounter — stats count-up on view
// ============================================================
export function NumberCounter({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let raf = 0;
    const step = (t: number) => {
      if (start === null) start = t;
      const elapsed = (t - start) / 1000;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(to * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

// ============================================================
// Marquee — infinite horizontal scroll (trust bar)
// ============================================================
export function Marquee({
  children,
  speed = 40,
  className,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="flex gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        <div className="flex gap-10 shrink-0">{children}</div>
        <div className="flex gap-10 shrink-0" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

// ============================================================
// FilmGrain — subtle noise overlay
// ============================================================
export function FilmGrain({ opacity = 0.025 }: { opacity?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] mix-blend-multiply"
      style={{
        opacity,
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.7 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
