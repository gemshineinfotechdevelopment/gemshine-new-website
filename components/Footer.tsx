import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/lib/site";

const links = [["Home", "/#home"], ["About", "/#about"], ["Services", "/#services"], ["Contact", "/#contact"], ["Privacy Policy", "/privacy/"]];
const socials = [["LinkedIn", site.social.linkedin, FaLinkedinIn], ["Instagram", site.social.instagram, FaInstagram], ["Facebook", site.social.facebook, FaFacebookF]] as const;

export default function Footer() {
  return (
    <footer className="border-t border-neon/25 bg-midnight pt-14">
      <div className="wrap flex flex-col gap-10 pb-10 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-4"><img src="/logo.webp" alt="" width={517} height={435} loading="lazy" className="h-12 w-auto" /><p className="font-display font-semibold">{site.legalLine}</p></div>
          <p className="mt-4 max-w-md text-mist">&ldquo;{site.tagline}&rdquo;</p>
        </div>
        <nav aria-label="Footer"><ul className="flex flex-wrap gap-x-7">{links.map(([l, h]) => <li key={l}><Link href={h} className="inline-flex min-h-11 items-center text-sm font-semibold text-mist hover:text-cyan">{l}</Link></li>)}</ul></nav>
        <ul className="flex gap-3">
          {socials.map(([label, url, Icon]) => (
            <li key={label}>
              {url
                ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-12 w-12 place-items-center border border-neon/40 text-cyan transition hover:bg-cyber hover:text-white hover:shadow-[0_0_20px_#0066ff]"><Icon aria-hidden /></a>
                : <span role="img" aria-label={`${label} profile link coming soon`} title={`${label}: link coming soon`} className="grid h-12 w-12 place-items-center border border-neon/25 text-mist"><Icon aria-hidden /></span>}
            </li>
          ))}
        </ul>
      </div>
      <p className="border-t border-white/10 px-5 py-5 text-center text-sm text-mist">© 2026 GEMSHINE. All Rights Reserved.</p>
    </footer>
  );
}
