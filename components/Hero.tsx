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
      gsap.from(".hero-in", { y: 20, opacity: 0, duration: 0.45, stagger: 0.06, ease: "power3.out" });
      gsap.from(".hero-panel", { scale: 0.92, opacity: 0, duration: 0.45, stagger: 0.08, delay: 0.25, ease: "back.out(1.4)" });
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
    <section id="home" ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-[#050D1A] via-[#050D1A] to-[#030712] pt-[76px]">
      <div aria-hidden className="aurora absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -left-32 top-24 h-[440px] w-[440px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 107 255 / .22), transparent 68%)" }} />
      <div aria-hidden className="pointer-events-none absolute right-[6%] top-[20%] h-[480px] w-[480px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 217 245 / .14), transparent 68%)" }} />
      <div aria-hidden className="grid-bg absolute inset-0" />
      <BinaryRain />
      <div className="relative z-10 mx-auto grid w-[min(1320px,100%-1.5rem)] items-center gap-6 py-8 sm:w-[min(1320px,100%-2.5rem)] lg:grid-cols-[1.04fr_0.96fr] lg:gap-4 lg:py-6">
        <div className="min-w-0">
          <div className="hero-in inline-flex max-w-full items-center gap-2 rounded-full border border-cyan/30 bg-[#001D3D]/75 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-cyan">
            <span className="h-2 w-2 shrink-0 rounded-full bg-cyan shadow-[0_0_10px_#00D9F5]" />
            <span>Enterprise Cybersecurity &amp; Integrated IT</span>
          </div>
          <h1 className="hero-in mt-5 text-[clamp(1.95rem,6vw,5rem)] font-bold leading-[1.06] tracking-[-0.03em]">
            <span className="bg-gradient-to-br from-white via-white to-[#8fdcff] bg-clip-text text-transparent">SECURE YOUR DIGITAL FUTURE</span>
          </h1>
          <p className="hero-in font-display mt-5 max-w-xl text-base font-medium leading-relaxed text-cyan min-[480px]:text-lg sm:mt-6 sm:text-xl">{site.tagline}</p>
          <p className="hero-in lead mt-3.5 !max-w-xl sm:mt-4">Your trusted partner in IT infrastructure, cybersecurity, digital transformation, web development and integrated business solutions.</p>
          <div className="hero-in mt-7 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:gap-4">
            <Button href="#services" className="w-full sm:w-auto">Explore Our Services</Button>
            <Button href="#contact" ghost className="w-full sm:w-auto">Contact Our Experts</Button>
          </div>
        </div>
        <div className="relative h-[min(86vw,380px)] min-w-0 sm:h-[480px] lg:h-[min(78vh,680px)]">
          <Visual variant="hero" className="absolute inset-0 lg:-inset-x-10" />
          {panels.map(({ icon: Icon, label, pos, depth }) => (
            <div key={label} data-depth={depth} className={`hero-float pointer-events-none absolute hidden max-w-[calc(100%-1rem)] sm:block ${pos}`}>
              <div className="hero-panel rounded-xl bg-gradient-to-r from-cyan/45 to-cyber/30 p-px shadow-[0_14px_34px_-10px_rgb(0_107_255/.5)]">
                <div className="glass flex items-center gap-2.5 rounded-[calc(0.75rem-1px)] px-3.5 py-2.5 lg:gap-3 lg:px-4 lg:py-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-cyan/35 bg-[#001D3D]/80 text-cyan"><Icon className="h-4 w-4" aria-hidden /></span>
                  <span className="text-xs font-bold text-white lg:text-sm">{label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-abyss to-transparent" />
    </section>
  );
}
