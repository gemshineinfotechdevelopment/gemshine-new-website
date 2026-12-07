"use client";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { PointerEvent } from "react";
import { services } from "@/lib/site";
import { Reveal } from "./ui";
import Visual from "./Visual";

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${(0.5 - py) * 7}deg`); el.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
  el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
}
const reset = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };

export default function Services() {
  return (
    <section id="services" className="relative bg-midnight py-16 sm:py-24 lg:py-32">
      <div className="wrap">
        <Reveal><h2 className="h2">Our Services</h2><p className="lead mt-4">Four connected service areas covering your technology, security, web &amp; mobile engineering, and online presence.</p></Reveal>
        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => {
            const detailHref = "href" in s ? s.href : undefined;
            return (
              <Reveal key={s.key} delay={(i % 2) * 0.04} className="min-w-0 [perspective:1200px] lg:col-span-3">
                <article onPointerMove={tilt} onPointerLeave={reset} className={`group h-full transition-[transform,filter] duration-200 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:drop-shadow-[0_0_26px_rgb(0_102_255/.5)] ${detailHref ? "cursor-pointer" : ""}`}>
                  <div className="edge facet h-full [--c:18px] sm:[--c:26px]">
                    <div className="facet relative flex h-full flex-col overflow-hidden bg-[#04102b] p-5 [--c:18px] sm:p-7 sm:[--c:26px]">
                      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: "radial-gradient(340px circle at var(--mx,50%) var(--my,0%), rgb(0 163 255 / .22), transparent 65%)" }} />
                      <Visual variant="icon" icon={s.key} className="relative -mt-1 mb-3 h-32 w-full sm:-mt-2 sm:h-36" />
                      <h3 className={`relative text-xl font-semibold leading-snug ${detailHref ? "transition-colors group-hover:text-cyan" : ""}`}>{s.title}</h3>
                      <ul className="relative mt-5 space-y-2.5 text-[0.95rem] text-mist">
                        {s.items.map((item) => <li key={item} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden />{item}</li>)}
                      </ul>
                      <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
                        {detailHref && (
                          <Link href={detailHref} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-white transition-colors hover:text-cyan after:absolute after:inset-0 after:z-0">
                            Explore full details
                            <ArrowRight className="h-4 w-4 text-cyan" aria-hidden />
                          </Link>
                        )}
                        <a href="#contact" onClick={() => window.dispatchEvent(new CustomEvent("enquire", { detail: s.title }))} className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-cyan hover:underline">
                          Enquire about this service
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
