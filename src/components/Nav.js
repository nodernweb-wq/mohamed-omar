"use client";
import { useEffect, useRef, useState } from "react";
import Mark from "./Mark";
import Icon from "./Icon";

export default function Nav({ site, nav, ui, wa }) {
  const [open, setOpen] = useState(false);
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const f = () => { raf = 0; const h = document.documentElement.scrollHeight - innerHeight; const p = h > 0 ? Math.min(1, scrollY / h) : 0; if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.02, p)})`; };
    const on = () => { if (!raf) raf = requestAnimationFrame(f); };
    f(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <header className="e-down sticky top-0 z-50 w-full border-b border-outline bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-lg px-page-mobile md:h-20 md:px-page-desktop">
        <a href="#top" className="flex items-center gap-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label={site.name}>
          <Mark className="h-5 w-8 md:h-6 md:w-[38px]" />
          <span className="whitespace-nowrap font-headline text-[15px] tracking-tight md:text-title-md">{site.shortName}</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-xl lg:flex">
          {nav.map((x) => <a key={x.href} href={x.href} className="font-label text-label-lg text-on-surface-muted transition-colors hover:text-primary">{x.label}</a>)}
        </nav>
        <div className="flex items-center gap-sm">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-lg py-sm font-label text-label-lg text-on-primary transition-transform duration-[380ms] ease-spring hover:scale-[1.03] active:scale-[0.98]">{ui.whatsapp}</a>
          <button type="button" aria-label={ui.menu} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-outline lg:hidden"><Icon n={open ? "close" : "menu"} /></button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-outline bg-surface lg:hidden">
          <ul className="px-page-mobile py-sm">{nav.map((x) => <li key={x.href}><a href={x.href} onClick={() => setOpen(false)} className="block border-b border-outline py-md font-label text-title-md text-on-surface">{x.label}</a></li>)}</ul>
        </nav>
      )}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-surface-container"><div ref={bar} className="h-full origin-left bg-primary" style={{ transform: "scaleX(.02)", willChange: "transform" }} /></div>
    </header>
  );
}
