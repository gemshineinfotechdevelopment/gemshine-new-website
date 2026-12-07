import { Eye, KeyRound, Network } from "lucide-react";
import { Reveal } from "./ui";
import Visual from "./Visual";

export default function Protect() {
  return (
    <section aria-labelledby="protect-title" className="relative overflow-hidden bg-[#01040d] py-16 sm:py-24 lg:py-28">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 62%, rgb(0 90 255 / .26), transparent 70%)" }} />
      <div className="wrap relative text-center">
        <Reveal>
          <h2 id="protect-title" className="h2 mx-auto max-w-4xl !text-[clamp(1.7rem,5.4vw,4.2rem)]">PROTECTING WHAT MATTERS MOST</h2>
          <p className="lead mx-auto mt-4 sm:mt-5">Building stronger digital environments through proactive security awareness, IT best practices and reliable technology solutions.</p>
        </Reveal>
      </div>
      <Visual variant="protect" className="relative mx-auto mt-4 h-[300px] w-full max-w-[1400px] min-[480px]:h-[380px] sm:h-[480px] lg:h-[560px]" />
      <ul className="wrap relative grid gap-4 border-t border-neon/25 pt-7 sm:grid-cols-3 sm:gap-6 sm:pt-8">
        {[{ i: Network, t: "Network Security" }, { i: Eye, t: "Security Awareness" }, { i: KeyRound, t: "IT Best Practices" }].map(({ i: Icon, t }) => (
          <li key={t} className="flex items-center gap-3 sm:justify-center"><Icon className="h-5 w-5 shrink-0 text-cyan" aria-hidden /><span className="font-display text-sm font-semibold sm:text-base">{t}</span></li>
        ))}
      </ul>
    </section>
  );
}
