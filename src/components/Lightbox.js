"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "./Icon";

// Full-screen viewer: prev/next, thumbnails, loader, and click / button zoom with drag-scroll panning (touch: scroll to pan).
export default function Lightbox({ box, ui, onClose }) {
  const dlg = useRef(null);
  const scroller = useRef(null);
  const focus = useRef({ x: 0.5, y: 0.5 });
  const [i, setI] = useState(box.i || 0);
  const [loaded, setLoaded] = useState(false);
  const [zoom, setZoom] = useState(false);
  const imgs = box.images;
  const cur = imgs[i];

  useEffect(() => { dlg.current?.showModal(); }, []);
  const go = useCallback((d) => { setI((v) => (v + d + imgs.length) % imgs.length); setLoaded(false); setZoom(false); }, [imgs.length]);
  useEffect(() => {
    const k = (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [go]);

  // keep the clicked point centred after zooming
  useLayoutEffect(() => {
    const s = scroller.current; if (!s || !zoom) return;
    s.scrollLeft = focus.current.x * s.scrollWidth - s.clientWidth / 2;
    s.scrollTop = focus.current.y * s.scrollHeight - s.clientHeight / 2;
  }, [zoom]);

  const toggle = (e) => {
    if (!zoom && e) { const r = e.currentTarget.getBoundingClientRect(); focus.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; }
    else focus.current = { x: 0.5, y: 0.5 };
    setZoom((z) => !z);
  };

  // drag to pan when zoomed (mouse); a drag must not count as a click
  const drag = useRef(null), moved = useRef(false);
  const down = (e) => { if (!zoom || e.pointerType !== "mouse") return; moved.current = false; drag.current = { x: e.clientX, y: e.clientY, l: scroller.current.scrollLeft, t: scroller.current.scrollTop }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => { const d = drag.current; if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true; scroller.current.scrollLeft = d.l - dx; scroller.current.scrollTop = d.t - dy; };
  const up = () => { drag.current = null; };
  const click = (e) => { if (moved.current) { moved.current = false; return; } toggle(e); };

  return (
    <dialog ref={dlg} onClose={onClose} onClick={(e) => e.target === dlg.current && dlg.current.close()} aria-labelledby="lb-title" className="dlg">
      <div className="mx-auto flex h-full max-w-6xl items-stretch p-0 sm:p-md" onClick={(e) => e.target === e.currentTarget && dlg.current.close()}>
        <div className="flex max-h-full w-full flex-col gap-sm overflow-hidden rounded-none border border-outline bg-surface-deep/95 p-md text-on-surface sm:gap-md sm:rounded-lg sm:p-lg">
          <header className="flex shrink-0 items-center justify-between gap-md border-b border-outline pb-md">
            <div className="min-w-0"><h2 id="lb-title" className="truncate font-headline text-[20px] font-bold tracking-tight md:text-headline-md">{cur?.title || box.title}</h2><p className="truncate font-mono text-mono-sm uppercase text-on-surface-muted">{cur?.sector || box.sector}</p></div>
            <div className="flex shrink-0 items-center gap-sm">
              {imgs.length > 0 && <span className="hidden font-mono text-mono-md tabular-nums text-primary sm:block">{String(i + 1).padStart(2, "0")} / {String(imgs.length).padStart(2, "0")}</span>}
              {cur && <button type="button" onClick={() => toggle(null)} aria-label={zoom ? ui.zoomOut : ui.zoomIn} className="grid h-11 w-11 place-items-center rounded-full border border-outline transition-colors hover:border-primary hover:text-primary"><Icon n={zoom ? "zoomOut" : "zoomIn"} /></button>}
              <button type="button" onClick={() => dlg.current.close()} aria-label={ui.close} className="grid h-11 w-11 place-items-center rounded-full border border-outline transition-colors hover:border-primary hover:text-primary"><Icon n="close" /></button>
            </div>
          </header>

          <div className="relative min-h-0 flex-1 rounded-lg border border-outline bg-surface-base">
            {imgs.length > 1 && !zoom && <button type="button" onClick={() => go(-1)} aria-label={ui.prev} className="absolute start-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-outline bg-surface/90 transition-colors hover:border-primary hover:text-primary"><Icon n="chevL" /></button>}
            {cur?.src ? (
              <div ref={scroller} className={`no-sb absolute inset-0 ${zoom ? "cursor-zoom-out overflow-auto" : "cursor-zoom-in overflow-hidden"}`}>
                <div className={`flex items-center justify-center ${zoom ? "min-h-full min-w-full" : "h-full w-full p-sm sm:p-md"}`}>
                  {!loaded && <span role="status" aria-label="Loading" className="absolute grid place-items-center"><span className="h-10 w-10 animate-[spin_.8s_linear_infinite] rounded-full border-[3px] border-white/15 border-t-primary" /></span>}
                  <img key={cur.src} src={cur.src} alt={cur.alt || ""} draggable={false} onLoad={() => setLoaded(true)} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={click}
                    style={zoom ? { width: "220%", maxWidth: "none", height: "auto", touchAction: "pan-x pan-y" } : undefined}
                    className={`select-none rounded-md transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"} ${zoom ? "" : "max-h-full max-w-full object-contain"}`} />
                </div>
              </div>
            ) : <p className="grid h-full min-h-[240px] place-items-center px-lg text-center font-body text-on-surface-muted">{ui.noImages}</p>}
            {imgs.length > 1 && !zoom && <button type="button" onClick={() => go(1)} aria-label={ui.next} className="absolute end-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-outline bg-surface/90 transition-colors hover:border-primary hover:text-primary"><Icon n="chevR" /></button>}
          </div>

          {imgs.length > 1 && (
            <div className="no-sb flex shrink-0 gap-sm overflow-x-auto">
              {imgs.map((im, n) => <button key={im.src + n} type="button" onClick={() => { setI(n); setLoaded(false); setZoom(false); }} aria-label={`${n + 1}`} aria-current={n === i} className={`h-14 w-14 shrink-0 overflow-hidden rounded-md border transition-all sm:h-16 sm:w-16 ${n === i ? "border-primary" : "border-outline opacity-60 hover:opacity-100"}`}><img src={im.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" /></button>)}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
