"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logoImg from "@/assets/logo.webp";
import { nav, site } from "@/lib/site";
import { Magnetic } from "./ui";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      if (pathname?.startsWith("/services")) { setActive("services"); return; }
      if (pathname && pathname !== "/") { setActive(""); return; }
      let current = "home";
      for (const n of nav) { const el = document.getElementById(n.id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = n.id; }
      setActive(current);
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", esc); wide.addEventListener("change", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); wide.removeEventListener("change", close); };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled || open ? "border-neon/25 bg-midnight/85 backdrop-blur-xl" : "border-white/5 bg-white/[0.02] backdrop-blur-sm"}`}>
      <nav aria-label="Main" className="mx-auto flex h-[76px] w-[min(1320px,100%-1.5rem)] items-center justify-between gap-2 sm:w-[min(1320px,100%-2rem)] sm:gap-4">
        <Link href="/#home" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img src={logoImg.src} alt="GEMSHINE INFOTECH GS diamond logo" width={517} height={435} fetchPriority="high" decoding="sync" className="h-8 w-auto shrink-0 sm:h-10" />
          <span className="font-display whitespace-nowrap text-[0.8rem] font-bold tracking-[0.04em] min-[375px]:text-sm min-[375px]:tracking-[0.07em] sm:text-base sm:tracking-[0.1em] lg:text-sm lg:tracking-[0.08em] xl:text-lg xl:tracking-[0.12em]">{site.name}</span>
        </Link>
        <ul className="hidden items-center gap-3.5 lg:flex xl:gap-6 2xl:gap-7">
          {nav.map((n) => (
            <li key={n.id}><Link href={`/#${n.id}`} aria-current={active === n.id ? "location" : undefined} className={`relative whitespace-nowrap py-2 text-[13px] font-semibold transition-colors hover:text-cyan xl:text-sm ${active === n.id ? "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-cyan after:shadow-[0_0_10px_#00e5ff]" : "text-mist"}`}>{n.label}</Link></li>
          ))}
        </ul>
        <Magnetic glow className="!hidden shrink-0 lg:!inline-flex"><Link href="/#contact" className="btn btn-primary facet !min-h-10 whitespace-nowrap !px-3.5 !text-xs xl:!min-h-11 xl:!px-5 xl:!text-sm">Get a Free Consultation</Link></Magnetic>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid h-11 w-11 shrink-0 place-items-center lg:hidden">{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-neon/20 bg-midnight px-5 py-4 lg:hidden">
            <ul>{nav.map((n) => <li key={n.id} className="border-b border-white/10"><Link href={`/#${n.id}`} onClick={() => { document.body.style.overflow = ""; setOpen(false); }} className="font-display block py-4 text-xl">{n.label}</Link></li>)}</ul>
            <Link href="/#contact" onClick={() => { document.body.style.overflow = ""; setOpen(false); }} className="btn btn-primary facet mt-6 w-full">Get a Free Consultation</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
