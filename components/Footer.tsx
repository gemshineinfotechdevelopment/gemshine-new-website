import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import logoImg from "@/assets/logo.webp";
import { services, site } from "@/lib/site";

const links = [["Home", "/#home"], ["About Us", "/#about"], ["Services", "/#services"], ["Why GEMSHINE INFOTECH", "/#why"], ["Contact", "/#contact"], ["Privacy Policy", "/privacy/"], ["Terms & Conditions", "/terms/"]];
const socials = [["LinkedIn", site.social.linkedin, FaLinkedinIn], ["Instagram", site.social.instagram, FaInstagram], ["Facebook", site.social.facebook, FaFacebookF]] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#050D1A] to-[#020611] pt-14">
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-56 w-[640px] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(ellipse, rgb(0 107 255 / .16), transparent 70%)" }} />

      <div className="wrap relative grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_1.05fr_1.05fr]">
        <div className="min-w-0">
          <div className="flex items-center gap-3.5">
            <img src={logoImg.src} alt="" width={517} height={435} loading="lazy" className="h-11 w-auto shrink-0 sm:h-12" />
            <div>
              <p className="font-display text-base font-bold tracking-[0.08em] text-white">{site.name}</p>
              <p className="text-xs font-medium text-cyan">{site.positioning}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">&ldquo;{site.tagline}&rdquo;</p>
          <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social media">
            {socials.map(([label, url, Icon]) => (
              <li key={label}>
                {url
                  ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-lg border border-neon/35 bg-[#001D3D]/45 text-cyan transition hover:-translate-y-0.5 hover:border-cyan hover:bg-cyber hover:text-white hover:shadow-[0_0_20px_rgb(0_217_245/.45)]"><Icon aria-hidden /></a>
                  : <span role="img" aria-label={`${label} profile link coming soon`} title={`${label}: link coming soon`} className="grid h-11 w-11 place-items-center rounded-lg border border-neon/25 bg-[#001D3D]/25 text-mist"><Icon aria-hidden /></span>}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links" className="min-w-0">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">Quick Links</h3>
          <ul className="mt-4 space-y-1.5">
            {links.map(([l, h]) => (
              <li key={l}><Link href={h} className="inline-flex min-h-9 items-center text-sm font-medium text-mist transition-colors hover:text-cyan">{l}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="min-w-0">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">Our Services</h3>
          <ul className="mt-4 space-y-1.5">
            {services.map((s) => (
              <li key={s.key}><Link href={s.href} className="inline-flex min-h-9 items-center text-sm font-medium text-mist transition-colors hover:text-cyan">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">Contact Details</h3>
          <address className="mt-4 space-y-3 text-sm not-italic text-mist">
            <p className="flex gap-2.5 leading-relaxed"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden />{site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}</p>
            <a href={site.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-cyan"><Phone className="h-4 w-4 shrink-0 text-cyan" aria-hidden />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 break-all transition-colors hover:text-cyan"><Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden />{site.email}</a>
          </address>
        </div>
      </div>

      <div aria-hidden className="section-divider" />
      <p className="px-5 py-5 text-center text-xs text-mist sm:text-sm">© 2026 GEMSHINE INFOTECH. All Rights Reserved.</p>
    </footer>
  );
}
