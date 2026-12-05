import { Cpu, Lightbulb, ShieldCheck } from "lucide-react";
import { Reveal } from "./ui";
import Visual from "./Visual";
import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-[500px]">
          <Visual variant="orbit" className="absolute inset-0" />
          {/* The supplied logo file, unaltered. It only tilts in 3D, never past a readable angle. */}
          <div className="absolute inset-0 grid place-items-center [perspective:1100px]">
            <img src="/logo.webp" alt="GEMSHINE diamond logo" width={517} height={435} decoding="async" className="w-[56%] drop-shadow-[0_24px_46px_rgb(0_102_255/.65)] will-change-transform [animation:tilt_9s_ease-in-out_infinite]" />
          </div>
        </div>
        <Reveal>
          <h2 className="h2">Technology. Security. Innovation.</h2>
          <p className="lead mt-6">GEMSHINE is an integrated IT and business solutions provider committed to helping businesses grow through innovative technology, reliable IT infrastructure, cybersecurity solutions and digital transformation.</p>
          <ul className="mt-9 grid gap-px bg-neon/20 sm:grid-cols-3">
            {[{ i: Cpu, t: "Technology" }, { i: ShieldCheck, t: "Security" }, { i: Lightbulb, t: "Innovation" }].map(({ i: Icon, t }) => (
              <li key={t} className="flex items-center gap-3 bg-abyss py-4 sm:justify-center"><Icon className="h-5 w-5 text-cyan" aria-hidden /><span className="font-display font-semibold">{t}</span></li>
            ))}
          </ul>
          <p className="font-display mt-8 text-lg text-white/90">{site.supportTagline}</p>
        </Reveal>
      </div>
    </section>
  );
}
