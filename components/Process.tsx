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
      gsap.utils.toArray<HTMLElement>(".node").forEach((el, i) => tl.fromTo(el, { filter: "grayscale(1) brightness(.6)", scale: 0.85 }, { filter: "grayscale(0) brightness(1)", scale: 1, duration: 0.6 }, i * 1.1));
    });
    return () => mm.revert();
  }, []);
  return (
    <section aria-labelledby="process-title" className="bg-midnight py-24 sm:py-32">
      <div className="wrap">
        <Reveal><h2 id="process-title" className="h2">Our Work Process</h2></Reveal>
        <ol ref={root} className="relative mt-14 grid gap-12 lg:grid-cols-4 lg:gap-8">
          <li aria-hidden className="line-y absolute bottom-8 left-8 top-8 w-0.5 origin-top bg-gradient-to-b from-cyan to-cyber shadow-[0_0_14px_#00a3ff] lg:hidden" />
          <li aria-hidden className="line-x absolute left-8 right-[18%] top-8 hidden h-0.5 origin-left bg-gradient-to-r from-cyan to-cyber shadow-[0_0_14px_#00a3ff] lg:block" />
          {steps.map(({ n, t, d, i: Icon }) => (
            <li key={n} className="relative flex gap-6 lg:block">
              <div className="node relative grid h-16 w-16 shrink-0 place-items-center">
                <span className="absolute inset-[9px] rotate-45 border border-cyan bg-[#051a45] shadow-[0_0_24px_rgb(0_163_255/.7)]" />
                <Icon className="relative h-6 w-6 text-cyan" aria-hidden />
              </div>
              <div className="lg:mt-7">
                <h3 className="text-xl font-semibold"><span className="mr-3 text-neon">{n}</span>{t}</h3>
                <p className="mt-2 max-w-[26ch] text-mist">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
