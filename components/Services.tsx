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
    <section id="services" className="relative overflow-hidden bg-gradient-to-b from-[#050D1A] via-[#050D1A] to-[#030712] py-16 sm:py-24 lg:py-32">
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
      <div aria-hidden className="pointer-events-none absolute right-0 top-20 h-[440px] w-[440px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 107 255 / .18), transparent 68%)" }} />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-16 h-[400px] w-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 217 245 / .12), transparent 68%)" }} />

      <div className="wrap relative z-10">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-[#001D3D]/75 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan">Core Capabilities</p>
          <h2 className="h2 mt-4">Our Services</h2>
          <p className="lead mt-4">Four connected service areas covering your technology, security, web &amp; mobile engineering, and online presence.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:mt-14 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => {
            const detailHref = "href" in s ? s.href : undefined;
            return (
              <Reveal key={s.key} delay={(i % 2) * 0.05} className="min-w-0 [perspective:1200px] lg:col-span-3">
                <article onPointerMove={tilt} onPointerLeave={reset} className={`group h-full transition-[transform,filter] duration-300 ease-out hover:-translate-y-1.5 [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] ${detailHref ? "cursor-pointer" : ""}`}>
                  <div className="h-full rounded-2xl bg-gradient-to-br from-cyan/35 via-neon/15 to-cyber/30 p-px transition-all duration-300 group-hover:from-cyan/75 group-hover:via-cyber/45 group-hover:to-cyan/70 group-hover:shadow-[0_24px_54px_-14px_rgb(0_107_255/.55)]">
                    <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem-1px)] bg-gradient-to-b from-[#001D3D]/80 via-[#050D1A]/95 to-[#050D1A] p-5 sm:p-7" style={{ boxShadow: "inset 0 1px 0 rgb(255 255 255 / .08)" }}>
                      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(380px circle at var(--mx,50%) var(--my,0%), rgb(0 217 245 / .18), transparent 65%)" }} />
                      <div className="relative flex items-center justify-between gap-2">
                        <span className="rounded-md border border-cyan/30 bg-[#050D1A]/75 px-2.5 py-1 font-mono text-xs font-bold text-cyan">0{i + 1}</span>
                        <span className="h-px flex-1 bg-gradient-to-r from-cyan/30 to-transparent" aria-hidden />
                      </div>
                      <Visual variant="icon" icon={s.key} className="relative mb-3 mt-1 h-32 w-full sm:h-36" />
                      <h3 className={`relative text-xl font-semibold leading-snug ${detailHref ? "transition-colors group-hover:text-cyan" : ""}`}>{s.title}</h3>
                      <ul className="relative mt-5 space-y-2.5 text-[0.95rem] text-mist">
                        {s.items.map((item) => <li key={item} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden /><span>{item}</span></li>)}
                      </ul>
                      <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neon/15 pt-5">
                        {detailHref && (
                          <Link href={detailHref} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-white transition-colors hover:text-cyan after:absolute after:inset-0 after:z-0">
                            Explore full details
                            <ArrowRight className="h-4 w-4 text-cyan transition-transform group-hover:translate-x-0.5" aria-hidden />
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
