"use client";
import { useEffect } from "react";

// Scroll reveals ([data-rv]) + desktop cursor. Elements already on screen at load are left alone (no flicker, no LCP cost).
export default function Reveal() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io;
    if (!reduce && "IntersectionObserver" in window) {
      const vh = innerHeight;
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
      document.querySelectorAll("[data-rv]").forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.92) return;
        if (el.dataset.d) el.style.setProperty("--d", `${Number(el.dataset.d) * 0.09}s`);
        el.classList.add("rv-init"); io.observe(el);
      });
    }
    // cursor
    const cur = document.getElementById("cursor");
    let raf = 0, x = 0, y = 0, big = false;
    const ok = matchMedia("(hover: hover) and (min-width: 768px)").matches;
    const mv = (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(() => { raf = 0; cur.style.transform = `translate3d(${x}px,${y}px,0)`; cur.style.opacity = 1; }); const t = !!e.target.closest?.("[data-cursor]"); if (t !== big) { big = t; cur.classList.toggle("big", t); } };
    if (cur && ok) addEventListener("mousemove", mv, { passive: true });
    return () => { io?.disconnect(); removeEventListener("mousemove", mv); cancelAnimationFrame(raf); };
  }, []);
  return <div id="cursor" className="cursor" style={{ opacity: 0 }} aria-hidden="true"><i><b>Open</b></i></div>;
}
