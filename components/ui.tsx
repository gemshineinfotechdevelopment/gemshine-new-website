"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

export function Magnetic({ children, glow, className = "" }: { children: ReactNode; glow?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  return (
    <motion.span
      style={{ x, y }}
      className={`${glow ? "glow" : "inline-flex"} ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.18);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

export function Button({ href, children, ghost, className = "" }: { href: string; children: ReactNode; ghost?: boolean; className?: string }) {
  return (
    <Magnetic glow={!ghost} className={className}>
      <a href={href} className={`btn w-full ${ghost ? "btn-ghost" : "btn-primary"}`}>{children}</a>
    </Magnetic>
  );
}

/** Subtle cybersecurity circuit lines and glowing network nodes for enterprise section backdrops. */
export function CircuitBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.22] ${className}`} fill="none">
      <defs>
        <linearGradient id="circuit-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00D9F5" stopOpacity="0" />
          <stop offset="45%" stopColor="#00D9F5" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#006BFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#circuit-line)" strokeWidth="1.2">
        <path d="M-40 120 H220 L280 180 H520 L580 120 H890 L950 180 H1240" />
        <path d="M-40 540 H180 L240 480 H460 L510 530 H820 L900 450 H1240" />
        <path d="M160 -20 V160 L230 230 V420 L160 490 V720" />
        <path d="M1040 -20 V140 L970 210 V460 L1040 530 V720" />
        <path d="M360 180 V310 L420 370 H740 L810 300 V180" />
      </g>
      <g fill="#00D9F5">
        {[[220, 120], [280, 180], [520, 180], [890, 120], [240, 480], [820, 530], [900, 450], [230, 230], [970, 210], [420, 370], [740, 370]].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="3" fillOpacity="0.85" />
            <circle cx={cx} cy={cy} r="7" fill="#006BFF" fillOpacity="0.22" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Scroll reveal. Used for section headings and key blocks only. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={`reveal ${className ?? ""}`} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -10px 0px" }} transition={{ duration: 0.24, delay: Math.min(delay, 0.08), ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

/** Soft light that follows a mouse pointer. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      const el = ref.current; if (!el) return;
      el.style.opacity = "1";
      el.style.transform = `translate3d(${e.clientX - 220}px, ${e.clientY - 220}px, 0)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 h-[440px] w-[440px] rounded-full opacity-0 mix-blend-screen will-change-transform" style={{ background: "radial-gradient(circle, rgb(0 163 255 / .11), transparent 65%)" }} />;
}
