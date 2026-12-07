import { Cpu, Lightbulb, ShieldCheck } from "lucide-react";
import logoImg from "@/assets/logo.webp";
import { Reveal } from "./ui";
import Visual from "./Visual";
import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="relative mx-auto aspect-square w-full max-w-[340px] min-[480px]:max-w-[420px] lg:max-w-[500px]">
          <Visual variant="orbit" className="absolute inset-0" />
          {/* The supplied logo file, unaltered. It only tilts in 3D, never past a readable angle. */}
          <div className="absolute inset-0 grid place-items-center [perspective:1100px]">
            <img src={logoImg.src} alt="GEMSHINE INFOTECH diamond logo" width={517} height={435} decoding="async" className="w-[56%] drop-shadow-[0_24px_46px_rgb(0_102_255/.65)] will-change-transform [animation:tilt_9s_ease-in-out_infinite]" />
          </div>
        </div>
        <Reveal className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">About Gemshine Infotech</p>
          <h2 className="h2 mt-2">Building Digital Excellence Through Innovation</h2>
          <p className="lead mt-5 sm:mt-6">Gemshine Infotech is a trusted IT solutions and software development company based in Sivakasi, Tamil Nadu, India. We specialize in delivering innovative, reliable, and scalable digital solutions that help businesses grow and succeed in today&apos;s competitive digital world.</p>
          <p className="lead mt-4">With a passion for technology and a commitment to excellence, we transform ideas into powerful digital experiences. From modern websites and mobile applications to custom software solutions and e-commerce platforms, we provide technology that makes businesses smarter, faster, and more efficient.</p>
          <p className="lead mt-4">We believe that every business deserves the right technology to reach its full potential. That&apos;s why we focus on understanding our clients&apos; needs, delivering quality solutions, maintaining transparency, and building long-term relationships based on trust.</p>
          <ul className="mt-8 grid gap-px bg-neon/20 sm:mt-9 sm:grid-cols-3">
            {[{ i: Cpu, t: "Technology" }, { i: ShieldCheck, t: "Security" }, { i: Lightbulb, t: "Innovation" }].map(({ i: Icon, t }) => (
              <li key={t} className="flex items-center gap-3 bg-abyss px-4 py-3.5 sm:justify-center sm:px-2 sm:py-4"><Icon className="h-5 w-5 shrink-0 text-cyan" aria-hidden /><span className="font-display font-semibold">{t}</span></li>
            ))}
          </ul>
          <p className="font-display mt-7 text-base text-white/90 sm:mt-8 sm:text-lg">{site.supportTagline}</p>
        </Reveal>
      </div>
    </section>
  );
}
