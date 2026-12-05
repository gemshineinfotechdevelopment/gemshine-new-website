"use client";
import gsap from "gsap";
import { Lock, Network, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "./ui";
import Visual from "./Visual";
import { site } from "@/lib/site";

/** Fixed bit pattern so server and client render the same markup. */
const bits = (seed: number) => Array.from({ length: 40 }, (_, i) => (((seed + 3) * (i + 7) * 2654435761) >>> 13) & 1).join("\n");

function BinaryRain() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(transparent,#000_25%,#000_65%,transparent)]">
      {[3, 11, 48, 57, 66, 78, 88, 96].map((left, i) => (
        <pre key={left} className="absolute top-0 font-mono text-[11px] leading-5 text-cyan/20" style={{ left: `${left}%`, animation: `fall ${22 + (i % 4) * 7}s linear infinite` }}>{bits(i) + "\n" + bits(i)}</pre>
      ))}
    </div>
  );
}

const panels = [
  { icon: ShieldCheck, label: "Cyber Security Audit", pos: "left-0 top-[16%]", depth: 26 },
  { icon: Network, label: "Network Security", pos: "right-0 top-[34%]", depth: 40 },
  { icon: Lock, label: "Information Security Policies", pos: "left-[8%] bottom-[12%]", depth: 18 },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-in", { y: 34, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.15 });
      gsap.from(".hero-panel", { scale: 0.85, opacity: 0, duration: 0.9, stagger: 0.18, delay: 1, ease: "back.out(1.6)" });
    });
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".hero-float");
      const to = items.map((el) => ({ x: gsap.quickTo(el, "x", { duration: 0.9 }), y: gsap.quickTo(el, "y", { duration: 0.9 }), d: Number(el.dataset.depth) }));
      const move = (e: PointerEvent) => { const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5; to.forEach((t) => { t.x(-nx * t.d); t.y(-ny * t.d); }); };
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="home" ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden bg-midnight pt-[76px]">
      <div aria-hidden className="aurora absolute inset-0" />
      <div aria-hidden className="grid-bg absolute inset-0" />
      <BinaryRain />
      <div className="relative z-10 mx-auto grid w-[min(1320px,100%-2.5rem)] items-center gap-2 py-10 lg:grid-cols-[1.02fr_1fr] lg:py-6">
        <div>
          <h1 className="hero-in text-[clamp(2.35rem,6.2vw,5rem)] font-bold leading-[1.04] tracking-[-0.03em]">
            <span className="bg-gradient-to-br from-white via-white to-[#8fdcff] bg-clip-text text-transparent">SECURE YOUR DIGITAL FUTURE</span>
          </h1>
          <p className="hero-in font-display mt-6 max-w-xl text-lg font-medium leading-relaxed text-cyan sm:text-xl">{site.tagline}</p>
          <p className="hero-in lead mt-4 !max-w-xl">Your trusted partner in IT infrastructure, cybersecurity, digital transformation, web development and integrated business solutions.</p>
          <div className="hero-in mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="#services">Explore Our Services</Button>
            <Button href="#contact" ghost>Contact Our Experts</Button>
          </div>
        </div>
        <div className="relative h-[min(92vw,430px)] sm:h-[520px] lg:h-[min(78vh,680px)]">
          <Visual variant="hero" className="absolute inset-0 lg:-inset-x-10" />
          {panels.map(({ icon: Icon, label, pos, depth }) => (
            <div key={label} data-depth={depth} className={`hero-float pointer-events-none absolute hidden sm:block ${pos}`}>
              <div className="hero-panel edge facet"><div className="glass facet flex items-center gap-3 px-4 py-3"><Icon className="h-5 w-5 text-cyan" aria-hidden /><span className="text-sm font-bold">{label}</span></div></div>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-abyss to-transparent" />
    </section>
  );
}
