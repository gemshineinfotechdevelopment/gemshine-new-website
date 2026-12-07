"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import logoImg from "@/assets/logo.webp";
import { nav, site } from "@/lib/site";
import { Magnetic } from "./ui";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const nextScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      if (pathname?.startsWith("/services")) { setActive("services"); return; }
      if (pathname && pathname !== "/") { setActive(""); return; }
      let current = "home";
      const threshold = window.innerHeight * 0.4;
      for (const n of nav) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top < threshold) current = n.id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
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

  const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    document.body.style.overflow = "";
    setOpen(false);
    if (pathname !== "/") return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActive(id);
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
    window.scrollTo({ top, behavior: "smooth" });
    history.replaceState(null, "", `/#${id}`);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${scrolled || open ? "border-cyan/25 bg-[#050D1A]/94 shadow-[0_12px_40px_-14px_rgb(0_107_255/.4)] backdrop-blur-md" : "border-white/10 bg-[#050D1A]/60 backdrop-blur-sm"}`}>
      <nav aria-label="Main" className="mx-auto flex h-[76px] w-[min(1320px,100%-1.5rem)] items-center justify-between gap-2 sm:w-[min(1320px,100%-2rem)] sm:gap-4">
        <Link href="/#home" onClick={(e) => handleAnchor(e, "home")} className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <img src={logoImg.src} alt="GEMSHINE INFOTECH GS diamond logo" width={517} height={435} fetchPriority="high" decoding="sync" className="h-8 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-10" />
          <span className="font-display whitespace-nowrap text-[0.8rem] font-bold tracking-[0.04em] min-[375px]:text-sm min-[375px]:tracking-[0.07em] sm:text-base sm:tracking-[0.1em] lg:text-sm lg:tracking-[0.08em] xl:text-lg xl:tracking-[0.12em]">{site.name}</span>
        </Link>
        <ul className="hidden items-center gap-3.5 lg:flex xl:gap-6 2xl:gap-7">
          {nav.map((n) => (
            <li key={n.id}>
              <Link href={`/#${n.id}`} onClick={(e) => handleAnchor(e, n.id)} aria-current={active === n.id ? "location" : undefined} className={`relative whitespace-nowrap py-2.5 text-[13px] font-semibold transition-colors hover:text-cyan xl:text-sm ${active === n.id ? "text-white" : "text-mist"}`}>
                {n.label}
                <span aria-hidden className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-cyber via-cyan to-cyber shadow-[0_0_12px_#00D9F5] transition-opacity duration-200 ${active === n.id ? "opacity-100" : "opacity-0"}`} />
              </Link>
            </li>
          ))}
        </ul>
        <Magnetic glow className="!hidden shrink-0 lg:!inline-flex"><Link href="/#contact" onClick={(e) => handleAnchor(e, "contact")} className="btn btn-primary !min-h-10 whitespace-nowrap !px-3.5 !text-xs xl:!min-h-11 xl:!px-5 xl:!text-sm">Get a Free Consultation</Link></Magnetic>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-neon/25 bg-[#001D3D]/40 text-white transition hover:border-cyan/60 hover:text-cyan lg:hidden">{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-cyan/25 bg-[#050D1A]/98 px-5 py-6 lg:hidden">
            <ul className="space-y-1">{nav.map((n) => <li key={n.id}><Link href={`/#${n.id}`} onClick={(e) => handleAnchor(e, n.id)} className={`font-display flex min-h-13 items-center justify-between rounded-xl border px-4 py-3 text-lg font-semibold transition-colors ${active === n.id ? "border-cyan/45 bg-[#001D3D]/60 text-cyan" : "border-transparent text-white hover:bg-white/[0.04]"}`}>{n.label}</Link></li>)}</ul>
            <Link href="/#contact" onClick={(e) => handleAnchor(e, "contact")} className="btn btn-primary mt-6 w-full">Get a Free Consultation</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
