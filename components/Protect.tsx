import { Eye, KeyRound, Network } from "lucide-react";
import { Reveal } from "./ui";
import Visual from "./Visual";

export default function Protect() {
  return (
    <section aria-labelledby="protect-title" className="relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#050D1A] to-[#030712] py-16 sm:py-24 lg:py-28">
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 62%, rgb(0 107 255 / .22), transparent 70%)" }} />
      <div className="wrap relative text-center">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-[#001D3D]/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan backdrop-blur-md">Cyber Defense Architecture</p>
          <h2 id="protect-title" className="h2 mx-auto mt-4 max-w-4xl !text-[clamp(1.7rem,5.4vw,4.2rem)]">PROTECTING WHAT MATTERS MOST</h2>
          <p className="lead mx-auto mt-4 sm:mt-5">Building stronger digital environments through proactive security awareness, IT best practices and reliable technology solutions.</p>
        </Reveal>
      </div>
      <Visual variant="protect" className="relative mx-auto mt-4 h-[300px] w-full max-w-[1400px] min-[480px]:h-[380px] sm:h-[480px] lg:h-[560px]" />
      <ul className="wrap relative grid gap-4 pt-4 sm:grid-cols-3 sm:gap-5">
        {[{ i: Network, t: "Network Security" }, { i: Eye, t: "Security Awareness" }, { i: KeyRound, t: "IT Best Practices" }].map(({ i: Icon, t }) => (
          <li key={t} className="cyber-card cyber-card-hover flex items-center gap-3 px-4 py-3.5 sm:justify-center">
            <Icon className="h-5 w-5 shrink-0 text-cyan" aria-hidden />
            <span className="font-display text-sm font-semibold sm:text-base">{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
