import { Compass, Cpu, Eye, Lightbulb, ShieldCheck } from "lucide-react";
import logoImg from "@/assets/logo.webp";
import { CircuitBackdrop, Reveal } from "./ui";
import Visual from "./Visual";
import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#050D1A] to-[#030712] py-16 sm:py-24 lg:py-32">
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
      <div aria-hidden className="pointer-events-none absolute -left-24 top-24 h-[420px] w-[420px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 107 255 / .2), transparent 68%)" }} />
      <div aria-hidden className="pointer-events-none absolute right-0 bottom-12 h-[400px] w-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 217 245 / .13), transparent 68%)" }} />
      <div aria-hidden className="grid-bg absolute inset-0 opacity-55" />
      <CircuitBackdrop />

      <div className="wrap relative z-10 grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        <Reveal className="min-w-0">
          <div className="cyber-card mx-auto max-w-[480px] p-4 sm:p-6">
            <div className="relative mx-auto aspect-square w-full max-w-[340px] min-[480px]:max-w-[400px] lg:max-w-[440px]">
              <Visual variant="orbit" className="absolute inset-0" />
              {/* The supplied logo file, unaltered. It only tilts in 3D, never past a readable angle. */}
              <div className="absolute inset-0 grid place-items-center [perspective:1100px]">
                <img src={logoImg.src} alt="GEMSHINE INFOTECH diamond logo" width={517} height={435} loading="lazy" decoding="async" className="w-[56%] drop-shadow-[0_24px_46px_rgb(0_107_255/.65)] will-change-transform [animation:tilt_9s_ease-in-out_infinite]" />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neon/20 bg-[#050D1A]/75 px-4 py-3 text-xs">
              <span className="font-display font-semibold text-white">{site.supportTagline}</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#00D9F5]" />
                Sivakasi, TN
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-[#001D3D]/75 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan">About Gemshine Infotech</p>
          <h2 className="h2 mt-4">Building Digital Excellence Through Innovation</h2>
          <p className="lead mt-5 sm:mt-6">Gemshine Infotech is a trusted IT solutions and software development company based in Sivakasi, Tamil Nadu, India. We specialize in delivering innovative, reliable, and scalable digital solutions that help businesses grow and succeed in today&apos;s competitive digital world.</p>
          <p className="lead mt-4">With a passion for technology and a commitment to excellence, we transform ideas into powerful digital experiences. From modern websites and mobile applications to custom software solutions and e-commerce platforms, we provide technology that makes businesses smarter, faster, and more efficient.</p>
          <p className="lead mt-4">We believe that every business deserves the right technology to reach its full potential. That&apos;s why we focus on understanding our clients&apos; needs, delivering quality solutions, maintaining transparency, and building long-term relationships based on trust.</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="cyber-card cyber-card-hover p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cyan/35 bg-[#001D3D]/70 text-cyan"><Compass className="h-4 w-4" aria-hidden /></span>
                <h3 className="text-base font-semibold text-white">Our Mission</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mist">Deliver innovative, reliable, and scalable digital experiences—from websites and mobile apps to custom software—that make businesses smarter, faster, and more efficient.</p>
            </div>
            <div className="cyber-card cyber-card-hover p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cyan/35 bg-[#001D3D]/70 text-cyan"><Eye className="h-4 w-4" aria-hidden /></span>
                <h3 className="text-base font-semibold text-white">Our Vision</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mist">Empower every business to reach its full potential with the right technology, built on quality engineering, transparency, and long-term client trust.</p>
            </div>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {[{ i: Cpu, t: "Technology" }, { i: ShieldCheck, t: "Security" }, { i: Lightbulb, t: "Innovation" }].map(({ i: Icon, t }) => (
              <li key={t} className="cyber-card cyber-card-hover flex items-center gap-3 px-4 py-3.5 sm:justify-center sm:px-3">
                <Icon className="h-5 w-5 shrink-0 text-cyan" aria-hidden />
                <span className="font-display text-sm font-semibold sm:text-base">{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
