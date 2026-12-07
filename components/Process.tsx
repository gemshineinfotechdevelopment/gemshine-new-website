"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LifeBuoy, Map, Rocket, Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { Reveal } from "./ui";

const steps = [
  { n: "01", t: "DISCOVER", d: "Understand business requirements.", i: Search },
  { n: "02", t: "PLAN", d: "Develop the right technology strategy.", i: Map },
  { n: "03", t: "IMPLEMENT", d: "Deliver professional solutions.", i: Rocket },
  { n: "04", t: "SUPPORT", d: "Provide ongoing assistance and improvement.", i: LifeBuoy },
];

export default function Process() {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 82%", end: "bottom 62%", scrub: 0.6 } });
      tl.fromTo(".line-x", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 4 }, 0).fromTo(".line-y", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: 4 }, 0);
      gsap.utils.toArray<HTMLElement>(".node").forEach((el, i) => tl.fromTo(el, { opacity: 0.45, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6 }, i * 1.1));
    });
    return () => mm.revert();
  }, []);
  return (
    <section aria-labelledby="process-title" className="bg-midnight py-16 sm:py-24 lg:py-32">
      <div className="wrap">
        <Reveal><h2 id="process-title" className="h2">Our Work Process</h2></Reveal>
        <ol ref={root} className="relative mt-10 grid gap-9 sm:mt-14 sm:gap-12 lg:grid-cols-4 lg:gap-8">
          <li aria-hidden className="line-y absolute bottom-8 left-7 top-8 w-0.5 origin-top bg-gradient-to-b from-cyan to-cyber shadow-[0_0_14px_#00a3ff] sm:left-8 lg:hidden" />
          <li aria-hidden className="line-x absolute left-8 right-[18%] top-8 hidden h-0.5 origin-left bg-gradient-to-r from-cyan to-cyber shadow-[0_0_14px_#00a3ff] lg:block" />
          {steps.map(({ n, t, d, i: Icon }) => (
            <li key={n} className="relative flex gap-4 sm:gap-6 lg:block">
              <div className="node relative grid h-14 w-14 shrink-0 place-items-center sm:h-16 sm:w-16">
                <span className="absolute inset-[8px] rotate-45 border border-cyan bg-[#051a45] shadow-[0_0_24px_rgb(0_163_255/.7)] sm:inset-[9px]" />
                <Icon className="relative h-5 w-5 text-cyan sm:h-6 sm:w-6" aria-hidden />
              </div>
              <div className="min-w-0 lg:mt-7">
                <h3 className="text-lg font-semibold sm:text-xl"><span className="mr-2.5 text-neon sm:mr-3">{n}</span>{t}</h3>
                <p className="mt-1.5 max-w-[26ch] text-sm text-mist sm:mt-2 sm:text-base">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
