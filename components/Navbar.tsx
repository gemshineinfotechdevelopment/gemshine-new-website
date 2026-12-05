"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
      <nav aria-label="Main" className="mx-auto flex h-[76px] w-[min(1320px,100%-2rem)] items-center justify-between gap-4">
        <Link href="/#home" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <img src="/logo.webp" alt="GEMSHINE GS diamond logo" width={517} height={435} fetchPriority="high" decoding="sync" className="h-10 w-auto" />
          <span className="font-display text-lg font-bold tracking-[0.12em]">{site.name}</span>
        </Link>
        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.id}><Link href={`/#${n.id}`} aria-current={active === n.id ? "location" : undefined} className={`relative py-2 text-sm font-semibold transition-colors hover:text-cyan ${active === n.id ? "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-cyan after:shadow-[0_0_10px_#00e5ff]" : "text-mist"}`}>{n.label}</Link></li>
          ))}
        </ul>
        <Magnetic glow className="!hidden lg:!inline-flex"><Link href="/#contact" className="btn btn-primary facet !min-h-11 !px-5 text-sm">Get a Free Consultation</Link></Magnetic>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid h-12 w-12 place-items-center lg:hidden">{open ? <X /> : <Menu />}</button>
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
