import { ExternalLink, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { fullAddress, site, whatsappUrl } from "@/lib/site";
import ContactForm from "./ContactForm";
import { CircuitBackdrop, Reveal } from "./ui";

const socials = [
  ["LinkedIn", site.social.linkedin, FaLinkedinIn],
  ["Instagram", site.social.instagram, FaInstagram],
  ["Facebook", site.social.facebook, FaFacebookF],
] as const;

export default function Contact() {
  const q = encodeURIComponent(site.mapQuery);
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#050D1A] to-[#001D3D]/35 py-16 sm:py-24 lg:py-32">
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
      <div aria-hidden className="pointer-events-none absolute -left-32 top-16 h-[460px] w-[460px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 107 255 / .22), transparent 68%)" }} />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-12 h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgb(0 217 245 / .16), transparent 68%)" }} />
      <div aria-hidden className="grid-bg absolute inset-0 opacity-75" />
      <CircuitBackdrop />

      <div className="wrap relative z-10">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-[#001D3D]/75 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            Secure Direct Channel
          </p>
          <h2 className="h2 mt-4">Contact Us</h2>
          <p className="lead mt-4">Tell us what you need. Call, email, message us on WhatsApp or use the secure enquiry form.</p>
        </Reveal>

        <div className="mt-10 grid items-start gap-8 sm:mt-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
          <Reveal className="min-w-0 space-y-6">
            <div className="cyber-card p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neon/20 pb-4">
                <h3 className="text-lg font-bold tracking-[0.06em] sm:text-xl sm:tracking-[0.09em]">{site.name}</h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyber/15 px-2.5 py-1 text-[11px] font-semibold text-cyan">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#00D9F5]" />
                  Sivakasi, India
                </span>
              </div>

              <address className="mt-5 space-y-3 not-italic">
                <div className="flex gap-3.5 rounded-xl border border-neon/15 bg-[#050D1A]/65 p-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan/30 bg-[#001D3D]/70 text-cyan"><MapPin className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-cyan">Office Address</p>
                    <p className="mt-1 text-sm leading-relaxed text-mist">{fullAddress}</p>
                  </div>
                </div>
                <a href={site.phoneHref} className="flex items-center gap-3.5 rounded-xl border border-neon/15 bg-[#050D1A]/65 p-3.5 transition-colors hover:border-cyan/45 hover:text-cyan">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan/30 bg-[#001D3D]/70 text-cyan"><Phone className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-mist">Phone / Direct Call</p>
                    <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">{site.phone}</p>
                  </div>
                </a>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3.5 rounded-xl border border-neon/15 bg-[#050D1A]/65 p-3.5 transition-colors hover:border-cyan/45 hover:text-cyan">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan/30 bg-[#001D3D]/70 text-cyan"><Mail className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-mist">Email Support</p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-white sm:text-base">{site.email}</p>
                  </div>
                </a>
              </address>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-neon/15 pt-5">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5 shrink-0 text-cyan" aria-hidden />
                  Chat on WhatsApp
                </a>
                <ul className="flex items-center gap-2.5" aria-label="Social media">
                  {socials.map(([label, url, Icon]) => (
                    <li key={label}>
                      {url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-lg border border-neon/30 bg-[#050D1A]/75 text-cyan transition hover:-translate-y-0.5 hover:border-cyan hover:bg-cyber hover:text-white hover:shadow-[0_0_20px_rgb(0_217_245/.45)]">
                          <Icon aria-hidden />
                        </a>
                      ) : (
                        <span role="img" aria-label={`${label} profile link coming soon`} className="grid h-11 w-11 place-items-center rounded-lg border border-neon/20 bg-[#050D1A]/50 text-mist">
                          <Icon aria-hidden />
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-cyan/40 via-cyber/20 to-neon/35 p-px shadow-[0_18px_48px_-18px_rgb(0_107_255/.45)]">
              <div className="overflow-hidden rounded-[calc(1rem-1px)] bg-[#050D1A]/90">
                <iframe title="Map showing the GemShine Infotech location in Satchiyapuram, Sivakasi" src={site.mapEmbedUrl} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="block h-64 w-full border-0 sm:h-72" />
              </div>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-cyan hover:underline">
              Open in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
