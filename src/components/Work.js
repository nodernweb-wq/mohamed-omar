"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
import Lightbox from "./Lightbox";

const TONE = {
  pearl: { t: "text-folder-pearl", b: "bg-folder-pearl", sh: "shadow-[0_20px_50px_rgba(216,165,174,0.12)]" },
  media: { t: "text-folder-smile", b: "bg-folder-media", sh: "shadow-[0_20px_50px_rgba(56,82,110,0.25)]" },
  belong: { t: "text-folder-belong", b: "bg-folder-belong", sh: "shadow-[0_20px_50px_rgba(188,166,128,0.12)]" },
  smile: { t: "text-folder-smile", b: "bg-folder-smile", sh: "shadow-[0_20px_50px_rgba(150,189,213,0.12)]" },
  pilgrimage: { t: "text-folder-pilgrimage", b: "bg-folder-pilgrimage", sh: "shadow-[0_20px_50px_rgba(167,139,98,0.14)]" },
  steps: { t: "text-folder-smile", b: "bg-folder-steps", sh: "shadow-[0_20px_50px_rgba(68,104,130,0.25)]" },
  soft: { t: "text-folder-soft", b: "bg-folder-soft", sh: "shadow-[0_20px_50px_rgba(200,173,152,0.12)]" },
};
const POS = ["t1 left-[12%] bottom-[-26px] -rotate-[8deg] z-10", "t2 left-1/2 -translate-x-1/2 bottom-[-34px] z-20", "t3 right-[12%] bottom-[-26px] rotate-[8deg] z-10"];

function Thumb({ im, i }) {
  return (
    <div className={`folder-thumb absolute h-[78%] w-[34%] overflow-hidden rounded-md border border-white/10 bg-gradient-to-br from-white/[.07] to-white/[.02] shadow-xl ${POS[i]}`}>
      {im?.src && <Image src={im.src} alt="" fill sizes="160px" quality={70} className="object-cover object-top" />}
    </div>
  );
}

export default function Work({ c }) {
  const { WORK: w, UI: ui } = c;
  const [cat, setCat] = useState("all");
  const [more, setMore] = useState(false);
  const [tick, setTick] = useState(0);
  const [box, setBox] = useState(null); // { title, sector, images, i }

  const isAll = cat === "all";
  const label = w.filters.find((f) => f.id === cat)?.label || "";
  const shown = more ? w.items : w.items.slice(0, w.initial);
  const hidden = w.items.length - shown.length;
  // gallery view: every design of the chosen category, in order, as one flat list
  const flat = useMemo(() => (isAll ? [] : w.items.filter((x) => x.cat === cat).flatMap((x) => x.images.map((im) => ({ ...im, title: x.title, sector: x.sector })))), [w.items, cat, isAll]);

  const pick = (id) => { setCat(id); setTick((t) => t + 1); };

  return (
    <section id="work" aria-label={w.title} className="cv border-b border-outline bg-surface py-section">
      <div className="mx-auto max-w-[1320px] px-page-mobile md:px-page-desktop">
        <div className="mb-2xl flex flex-col gap-lg lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-baseline gap-md">
            <h2 data-rv="clip" className="font-display text-display-lg-mobile md:text-display-lg">{w.title}</h2>
            <span data-rv="up" data-d="2" className="whitespace-nowrap font-mono text-mono-sm uppercase text-on-surface-muted">{isAll ? `${String(w.items.length).padStart(2, "0")} ${w.countLabel}` : `${String(flat.length).padStart(2, "0")} ${w.designs}`}</span>
          </div>
          <div role="group" aria-label="Filter" data-rv="up" data-d="1" className="no-sb -mx-page-mobile flex gap-sm overflow-x-auto px-page-mobile pb-1 lg:mx-0 lg:max-w-[760px] lg:flex-wrap lg:justify-end lg:overflow-visible lg:px-0">
            {w.filters.map((f) => (
              <button key={f.id} type="button" aria-pressed={cat === f.id} onClick={() => pick(f.id)} className={`min-h-[44px] shrink-0 rounded-full px-lg py-sm font-label text-label-lg transition-all duration-300 ${cat === f.id ? "bg-primary text-on-primary" : "border border-outline bg-surface-base text-on-surface-muted hover:border-primary/60 hover:text-on-surface"}`}>{f.label}</button>
            ))}
          </div>
        </div>

        {isAll ? (
          <>
            <div className="grid grid-flow-dense grid-cols-1 items-stretch gap-xl md:grid-cols-2 lg:grid-cols-3">
              {shown.map((x, n) => {
                const t = TONE[x.tone] || TONE.pearl;
                return (
                  <article key={`${x.id}-${tick}`} role="button" tabIndex={0} data-cursor onClick={() => setBox({ title: x.title, sector: x.sector, images: x.images, i: 0 })} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setBox({ title: x.title, sector: x.sector, images: x.images, i: 0 }))} aria-label={`${x.title} — ${x.images.length} ${w.designs}`} style={{ "--d": `${Math.min(n, 6) * 0.08}s` }} className={`folder-card group relative cursor-pointer rounded-lg pt-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${x.span === 2 ? "md:col-span-2" : ""}`}>
                    <div className="inline-flex items-center gap-sm rounded-t-md border border-b-0 border-outline bg-surface-container px-md py-sm">
                      <span className={`font-mono text-mono-sm uppercase ${t.t}`}>{String(w.items.indexOf(x) + 1).padStart(2, "0")}</span>
                      <span className={`h-1 w-1 rounded-full ${t.b}`} aria-hidden="true" />
                      <span className="font-mono text-mono-sm uppercase text-on-surface-muted">{x.sector}</span>
                    </div>
                    <div className={`relative overflow-hidden rounded-b-lg rounded-tr-lg border border-outline bg-surface-container ${t.sh}`}>
                      <div className={`h-1 w-full ${t.b}`} />
                      <div className="relative h-44 md:h-56">{[0, 1, 2].map((i) => <Thumb key={i} im={x.images[i]} i={i} />)}</div>
                      <div className="folder-flap relative z-30 flex items-end justify-between gap-md border-t border-outline bg-surface-base/95 p-lg backdrop-blur-sm">
                        <div className="min-w-0">
                          <h3 className="mb-xs font-headline text-[22px] font-bold leading-tight tracking-tight md:text-headline-md">{x.title}</h3>
                          <p className="font-mono text-mono-sm uppercase text-on-surface-muted">{x.sector}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-sm">
                          {x.images.length > 0 && <span className={`whitespace-nowrap font-mono text-mono-sm uppercase ${t.t}`}>{x.images.length} {w.designs}</span>}
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-surface-container text-on-surface transition-colors group-hover:bg-primary group-hover:text-on-primary"><Icon n="arrow" /></span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {(hidden > 0 || (more && w.items.length > w.initial)) && (
              <div className="mt-2xl flex justify-center">
                <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="inline-flex min-h-[44px] items-center gap-sm rounded-full border border-outline bg-surface-base px-xl py-md font-label text-label-lg transition-colors hover:border-primary hover:text-primary">{more ? w.showLess : w.showMore}<Icon n="chevD" className={`h-5 w-5 transition-transform ${more ? "rotate-180" : ""}`} /></button>
              </div>
            )}
          </>
        ) : flat.length ? (
          // gallery: each card has the exact ratio of its image
          <ul className="columns-2 gap-md md:columns-3 md:gap-lg">
            {flat.map((im, n) => (
              <li key={`${im.src}-${tick}`} className="folder-card mb-md break-inside-avoid md:mb-lg" style={{ "--d": `${Math.min(n, 8) * 0.05}s` }}>
                <button type="button" data-cursor onClick={() => setBox({ title: label, sector: "", images: flat, i: n })} aria-label={`${im.title} — ${n + 1}`} className="group relative block w-full overflow-hidden rounded-md border border-outline bg-surface-container transition-colors duration-300 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" style={{ aspectRatio: `${im.w} / ${im.h}` }}>
                  <Image src={im.src} alt={im.alt || ""} fill sizes="(min-width:1024px) 420px, (min-width:768px) 33vw, 50vw" quality={80} className="object-cover transition-transform duration-500 ease-spring group-hover:scale-[1.04]" />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between gap-sm bg-gradient-to-t from-surface/90 to-transparent p-sm pt-lg transition-transform duration-300 group-hover:translate-y-0">
                    <span className="truncate font-mono text-mono-sm uppercase text-on-surface">{im.title}</span><Icon n="zoomIn" className="h-5 w-5 shrink-0 text-primary" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : <p className="py-2xl text-center font-body text-on-surface-muted">{ui.noImages}</p>}
      </div>
      {box && <Lightbox box={box} ui={ui} onClose={() => setBox(null)} />}
    </section>
  );
}
