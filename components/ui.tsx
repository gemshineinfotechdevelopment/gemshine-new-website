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
      <a href={href} className={`btn facet w-full ${ghost ? "btn-ghost" : "btn-primary"}`}>{children}</a>
    </Magnetic>
  );
}

/** Scroll reveal. Used for section headings and key blocks only. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={`reveal ${className ?? ""}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -20px 0px" }} transition={{ duration: 0.38, delay, ease: [0.2, 0.7, 0.2, 1] }}>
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
