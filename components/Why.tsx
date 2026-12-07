"use client";
import { animate, AnimatePresence, motion, useInView } from "framer-motion";
import { Blocks, Briefcase, Headset, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { verifiedStats } from "@/lib/site";
import { Reveal } from "./ui";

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
    <section id="why" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="wrap">
        <Reveal><h2 className="h2">Why Choose GEMSHINE INFOTECH</h2><p className="lead mt-4">Select a strength to see what it means for your business.</p></Reveal>
        <div className="mt-10 grid items-center gap-8 sm:mt-12 lg:grid-cols-2 lg:gap-10">
          <ul className="min-w-0 space-y-2.5">
            {reasons.map((r, i) => (
              <li key={r.title}>
                <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} onFocus={() => setActive(i)}
                  className={`facet flex min-h-14 w-full cursor-pointer items-center gap-3.5 px-4 py-3.5 text-left transition-colors [--c:12px] sm:min-h-16 sm:gap-4 sm:px-5 sm:py-4 ${active === i ? "bg-gradient-to-r from-cyber/55 to-cyber/10 shadow-[inset_3px_0_0_#00e5ff]" : "bg-white/[0.035] hover:bg-white/[0.07]"}`}>
                  <r.icon className={`h-5 w-5 shrink-0 ${active === i ? "text-cyan" : "text-neon/70"}`} aria-hidden />
                  <span className="font-display text-sm font-semibold sm:text-base">{r.title}</span>
                </button>
                {active === i && <p className="px-4 pb-2 pt-3 text-sm text-mist sm:px-5 sm:text-base lg:hidden">{r.text}</p>}
              </li>
            ))}
          </ul>
          <div className="relative mx-auto hidden aspect-square w-full max-w-[500px] lg:block" aria-live="polite">
            <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
              <g className="origin-center [animation:spin-slow_60s_linear_infinite]" stroke="#00a3ff" strokeOpacity=".35"><circle cx="200" cy="200" r="192" strokeDasharray="1 11" strokeWidth="3" /><circle cx="200" cy="200" r="170" strokeDasharray="180 40" /></g>
              <path d="M200 40L360 200 200 360 40 200Z" stroke="#0066ff" strokeOpacity=".6" />
              {reasons.map((_, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2, x = +(200 + Math.cos(a) * 170).toFixed(2), y = +(200 + Math.sin(a) * 170).toFixed(2); return (
                <g key={i}><line x1="200" y1="200" x2={x} y2={y} stroke={active === i ? "#00e5ff" : "#0a3a8a"} strokeWidth={active === i ? 2 : 1} /><circle cx={x} cy={y} r={active === i ? 10 : 5} fill={active === i ? "#00e5ff" : "#0066ff"} /></g>); })}
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, rotateY: -40, scale: 0.94 }} animate={{ opacity: 1, rotateY: 0, scale: 1 }} exit={{ opacity: 0, rotateY: 40, scale: 0.94 }} transition={{ duration: 0.25 }} className="edge facet w-[66%] [--c:30px]">
                  <div className="facet bg-[#041334] px-6 py-8 text-center [--c:30px]">
                    <Icon className="mx-auto h-10 w-10 text-cyan drop-shadow-[0_0_14px_#00e5ff]" aria-hidden />
                    <h3 className="mt-4 text-lg font-semibold">{current.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{current.text}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        {verifiedStats.length > 0 && <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-neon/25 pt-10 md:grid-cols-4">{verifiedStats.map((s) => <Counter key={s.label} {...s} />)}</dl>}
      </div>
    </section>
  );
}
