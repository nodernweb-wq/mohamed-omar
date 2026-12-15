"use client";
import { useEffect, useRef, useState } from "react";

// count-up number (SSR renders the final value, so no-JS / crawlers see the real number)
export default function Counter({ value, suffix = "", delay = 900, dur = 1800 }) {
  const [n, setN] = useState(value);
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf, t0;
    const tick = (t) => { t0 ??= t; const k = Math.min(1, (t - t0) / dur); setN(Math.round(value * (1 - Math.pow(1 - k, 4)))); if (k < 1) raf = requestAnimationFrame(tick); };
    const id = setTimeout(() => { raf = requestAnimationFrame(tick); }, delay);
    return () => { clearTimeout(id); cancelAnimationFrame(raf); };
  }, [value, delay, dur]);
  return <span ref={ref}>{n.toLocaleString("en-US")}{suffix}</span>;
}
