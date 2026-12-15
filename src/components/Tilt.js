"use client";
import { useRef } from "react";

// cursor-follow 3D tilt (desktop hover devices only; no layout work, transform only)
export default function Tilt({ children, className = "" }) {
  const r = useRef(null);
  const ok = () => matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const move = (e) => { if (!ok() || !r.current) return; const b = r.current.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5; r.current.style.transform = `perspective(900px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`; };
  const leave = () => { if (r.current) r.current.style.transform = "perspective(900px) rotateY(0) rotateX(0)"; };
  return <div ref={r} onMouseMove={move} onMouseLeave={leave} className={`tilt ${className}`}>{children}</div>;
}
