import { Button, Reveal } from "./ui";
import Visual from "./Visual";

export default function CTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-y border-neon/25 py-20 text-center sm:py-32 lg:py-40">
      <div aria-hidden className="aurora absolute inset-0" style={{ background: "radial-gradient(55% 75% at 50% 100%, rgb(0 102 255 / .5), transparent 70%), radial-gradient(30% 45% at 50% 0%, rgb(0 229 255 / .13), transparent 70%)" }} />
      <Visual variant="cta" className="absolute inset-0" />
      <Reveal className="wrap relative">
        <h2 id="cta-title" className="h2 mx-auto max-w-4xl !text-[clamp(1.7rem,5vw,3.9rem)]">READY TO TRANSFORM YOUR BUSINESS?</h2>
        <p className="lead mx-auto mt-4 !text-white/85 sm:mt-5">Let&apos;s build a smarter, safer and more successful digital future together.</p>
        <div className="mt-8 flex flex-col justify-center gap-3.5 sm:mt-10 sm:flex-row sm:gap-4">
          <Button href="#contact" className="w-full sm:w-auto">Start Your Project</Button>
          <Button href="#contact" ghost className="w-full sm:w-auto">Contact GEMSHINE INFOTECH</Button>
        </div>
      </Reveal>
    </section>
  );
}
