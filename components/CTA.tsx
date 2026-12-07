import { Button, Reveal } from "./ui";
import Visual from "./Visual";

export default function CTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden py-16 text-center sm:py-28 lg:py-36">
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
      <div aria-hidden className="aurora absolute inset-0" style={{ background: "radial-gradient(55% 75% at 50% 100%, rgb(0 107 255 / .45), transparent 70%), radial-gradient(30% 45% at 50% 0%, rgb(0 217 245 / .14), transparent 70%)" }} />
      <Visual variant="cta" className="absolute inset-0" />
      <Reveal className="wrap relative">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-cyan/40 via-cyber/20 to-neon/35 p-px shadow-[0_24px_64px_-16px_rgb(0_107_255/.45)]">
          <div className="glass rounded-[calc(1.5rem-1px)] px-5 py-12 sm:px-10 sm:py-16">
            <h2 id="cta-title" className="h2 mx-auto max-w-3xl !text-[clamp(1.7rem,4.6vw,3.4rem)]">READY TO TRANSFORM YOUR BUSINESS?</h2>
            <p className="lead mx-auto mt-4 !text-white/85 sm:mt-5">Let&apos;s build a smarter, safer and more successful digital future together.</p>
            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:mt-10 sm:flex-row sm:gap-4">
              <Button href="#contact" className="w-full sm:w-auto">Start Your Project</Button>
              <Button href="#contact" ghost className="w-full sm:w-auto">Contact GEMSHINE INFOTECH</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
