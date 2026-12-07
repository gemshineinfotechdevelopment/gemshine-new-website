"use client";
import { animate, AnimatePresence, motion, useInView } from "framer-motion";
import { Blocks, Briefcase, Headset, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { verifiedStats } from "@/lib/site";
import { CircuitBackdrop, Reveal } from "./ui";

const reasons = [
  { icon: Lightbulb, title: "Innovative Technology Solutions", text: "We look for the technology that fits the problem, so your business can work in smarter and more efficient ways." },
  { icon: Headset, title: "Professional IT Support", text: "Help with your infrastructure, networks and systems, along with practical IT consultation." },
  { icon: Briefcase, title: "Business-Focused Approach", text: "We start with your business requirements and shape the technology strategy around them." },
  { icon: ShieldCheck, title: "Reliable Digital Solutions", text: "Websites, systems and documentation planned with dependability and security in mind." },
  { icon: Blocks, title: "Integrated Service Expertise", text: "IT, security, web, marketing, ISO assistance and documentation support, brought together in one place." },
  { icon: Users, title: "Customer-Centric Support", text: "Ongoing assistance that listens to your needs and keeps improving what has been delivered." },
];

function Counter({ value, suffix, label }: (typeof verifiedStats)[number]) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, value, { duration: 1.6, onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [seen, value, suffix]);
  return <div><dd className="font-display text-4xl font-bold text-cyan"><span ref={ref}>{value + suffix}</span></dd><dt className="mt-1 text-mist">{label}</dt></div>;
}

export default function Why() {
  const [active, setActive] = useState(0);
  const current = reasons[active];
  const Icon = current.icon;
  return (
    <section id="why" className="relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#050D1A] to-[#030712] py-16 sm:py-24 lg:py-32">
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgb(0 107 255 / .18), transparent 68%)" }} />
      <CircuitBackdrop />

      <div className="wrap relative z-10">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-[#001D3D]/75 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan">Enterprise Advantage</p>
          <h2 className="h2 mt-4">Why Choose GEMSHINE INFOTECH</h2>
          <p className="lead mt-4">Select a strength to see what it means for your business.</p>
        </Reveal>
        <div className="mt-10 grid items-center gap-8 sm:mt-12 lg:grid-cols-2 lg:gap-10">
          <ul className="min-w-0 space-y-3">
            {reasons.map((r, i) => (
              <li key={r.title}>
                <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} onFocus={() => setActive(i)}
                  className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all sm:min-h-16 sm:gap-4 sm:px-5 sm:py-4 ${active === i ? "border-cyan/60 bg-gradient-to-r from-[#001D3D]/90 via-cyber/25 to-[#050D1A]/85 shadow-[0_12px_34px_-10px_rgb(0_107_255/.5),inset_0_1px_0_rgb(0_217_245/.25)]" : "border-neon/15 bg-[#050D1A]/75 hover:border-cyan/35 hover:bg-[#001D3D]/40"}`}>
                  <span className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors ${active === i ? "border-cyan/50 bg-cyber/25 text-cyan" : "border-neon/20 bg-[#030712]/80 text-neon/75"}`}>
                      <r.icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-white sm:text-base">{r.title}</span>
                  </span>
                  <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full transition-all ${active === i ? "bg-cyan shadow-[0_0_10px_#00D9F5]" : "bg-neon/25"}`} />
                </button>
                {active === i && <p className="px-4 pb-2 pt-3 text-sm text-mist sm:px-5 sm:text-base lg:hidden">{r.text}</p>}
              </li>
            ))}
          </ul>
          <div className="relative mx-auto hidden aspect-square w-full max-w-[500px] lg:block" aria-live="polite">
            <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
              <g className="origin-center [animation:spin-slow_60s_linear_infinite]" stroke="#00A3FF" strokeOpacity=".35"><circle cx="200" cy="200" r="192" strokeDasharray="1 11" strokeWidth="3" /><circle cx="200" cy="200" r="170" strokeDasharray="180 40" /></g>
              <path d="M200 40L360 200 200 360 40 200Z" stroke="#006BFF" strokeOpacity=".55" />
              {reasons.map((_, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2, x = +(200 + Math.cos(a) * 170).toFixed(2), y = +(200 + Math.sin(a) * 170).toFixed(2); return (
                <g key={i}><line x1="200" y1="200" x2={x} y2={y} stroke={active === i ? "#00D9F5" : "#0a3a8a"} strokeWidth={active === i ? 2 : 1} /><circle cx={x} cy={y} r={active === i ? 10 : 5} fill={active === i ? "#00D9F5" : "#006BFF"} /></g>); })}
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, rotateY: -30, scale: 0.94 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0, rotateY: 30, scale: 0.94 }} transition={{ duration: 0.25 }} className="w-[70%] rounded-2xl bg-gradient-to-br from-cyan/50 via-cyber/25 to-neon/45 p-px shadow-[0_24px_60px_-14px_rgb(0_107_255/.55)]">
                  <div className="glass rounded-[calc(1rem-1px)] px-6 py-8 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl border border-cyan/40 bg-[#001D3D]/80 text-cyan shadow-[0_0_24px_rgb(0_217_245/.35)]">
                      <Icon className="h-7 w-7" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-white">{current.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{current.text}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        {verifiedStats.length > 0 && <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-neon/25 pt-10 md:grid-cols-4">{verifiedStats.map((s) => <Counter key={s.label} {...s} />)}</dl>}
      </div>
    </section>
  );
}
