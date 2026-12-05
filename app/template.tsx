"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

/** Cinematic wipe on every route change. A CSS/JS overlay only, so content stays crawlable. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [wipe, setWipe] = useState(false);
  useEffect(() => setWipe(true), []);
  return (
    <>
      {wipe && !reduce && <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[60] border-b-2 border-cyan bg-midnight shadow-[0_0_40px_#00a3ff] will-change-transform" initial={{ y: "0%" }} animate={{ y: "-101%" }} transition={{ duration: 0.26, ease: [0.76, 0, 0.24, 1] }} />}
      {children}
    </>
  );
}
