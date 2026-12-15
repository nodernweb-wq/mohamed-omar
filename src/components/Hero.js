import Image from "next/image";
import Icon from "./Icon";
import Counter from "./Counter";

const d = (s) => ({ "--d": `${s}s` });
const W = ({ children, s }) => (
  <span className="mk">
    <span style={d(s)}>{children}</span>
  </span>
);

export default function Hero({ c, wa }) {
  const { HERO: h, STATS } = c;
  return (
    <section
      id="top"
      aria-label={h.first + " " + h.last}
      className="hero-atmosphere relative h-[calc(100svh-var(--nav))] overflow-hidden border-b border-outline"
    >
      <div
        aria-hidden="true"
        className="anim-glow pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-surface-container/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="anim-glow pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-surface-purple/70 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div className="relative mx-auto flex h-full max-w-[1320px] flex-col px-page-mobile py-[clamp(10px,2.6svh,40px)] md:px-page-desktop">
        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] items-center gap-[clamp(8px,2svh,32px)] lg:grid-cols-12 lg:grid-rows-1 lg:gap-xl">
          {/* copy */}
          <div className="flex flex-col items-center gap-[clamp(10px,2.4svh,24px)] text-center lg:col-span-7 lg:items-start lg:text-start">
            <div className="flex items-center gap-md">
              <span
                className="e-line block h-1 w-8 bg-primary"
                style={d(0.3)}
                aria-hidden="true"
              />
              <span
                className="e-up font-mono text-mono-md uppercase text-primary"
                style={d(0.35)}
              >
                {h.kicker}
              </span>
              <span
                className="e-line block h-1 w-8 bg-primary lg:hidden"
                style={d(0.3)}
                aria-hidden="true"
              />
            </div>
            <h1 className="flex flex-col items-center lg:items-start">
              <span className="font-display text-[clamp(34px,min(11vw,9.5svh),72px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
                <W s={0.45}>{h.first}</W>
              </span>
              <span className="font-serif text-[clamp(38px,min(12vw,10.5svh),80px)] italic leading-[1.04]">
                <W s={0.6}>
                  <span className="bg-gradient-to-r from-primary to-mint bg-clip-text pr-[.08em] text-transparent">
                    {h.last}
                  </span>
                </W>
              </span>
            </h1>
            <p
              className="e-up hidden max-w-xl text-pretty lg:block font-body text-[15px] leading-[1.55] text-on-surface-muted md:text-body-lg"
              style={d(0.85)}
            >
              {h.lead}
            </p>
            <div
              className="e-up hidden items-center gap-sm rounded-full border border-outline bg-surface-container px-md py-sm lg:inline-flex"
              style={d(1)}
            >
              <span className="relative h-2 w-2 rounded-full bg-primary">
                <i className="anim-ping absolute inset-0 rounded-full bg-primary" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[.08em] md:text-mono-sm">
                {h.chip}
              </span>
            </div>
          </div>

          {/* art */}
          <div className="relative flex min-h-0 items-center justify-center self-stretch [container-type:size] lg:col-span-5">
            <div
              aria-hidden="true"
              className="perspective-grid pointer-events-none absolute inset-x-0 bottom-0 h-[30%]"
            />
            <div
              className="e-halo relative aspect-square w-[min(360px,86cqh,86cqw)] rounded-full border border-primary/25 bg-gradient-to-b from-surface-container via-surface-deep to-surface shadow-[0_0_90px_rgba(203,255,72,0.18)]"
              style={d(0.5)}
            >
              <svg
                className="anim-orbit pointer-events-none absolute -inset-[8%] h-[116%] w-[116%]"
                viewBox="0 0 408 408"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="204"
                  cy="204"
                  r="198"
                  stroke="#CBFF48"
                  strokeOpacity=".32"
                  strokeDasharray="6 8"
                />
                <circle cx="204" cy="6" r="4" fill="#CBFF48" />
                <circle cx="344" cy="344" r="3" fill="#8BFFC0" />
              </svg>
              <div
                className="e-photo absolute inset-x-0 bottom-0 top-0 z-10 [clip-path:inset(0_round_0_0_9999px_9999px)] max-lg:-top-[34%] max-lg:[clip-path:inset(0_-12%_0_-12%_round_0_0_9999px_9999px)]"
                style={d(0.55)}
              >
                <Image
                  src={h.photo.src}
                  alt={h.photo.alt}
                  fill
                  priority
                  sizes="(min-width:1024px) 360px, 70vw"
                  quality={85}
                  className="object-contain object-bottom"
                />
              </div>
              <div
                className="tile absolute left-[-6%] top-[8%] z-20"
                style={{ ...d(1.2), "--fl": "floatA" }}
                aria-hidden="true"
              >
                <div className="grid h-[clamp(40px,6.5svh,56px)] w-[clamp(40px,6.5svh,56px)] place-items-center rounded-md border border-folder-smile/40 bg-gradient-to-br from-folder-media to-surface-deep shadow-xl backdrop-blur-sm">
                  <span className="font-headline text-title-lg text-folder-smile">
                    {h.tiles[0]}
                  </span>
                </div>
              </div>
              <div
                className="tile absolute right-[-6%] top-[16%] z-20"
                style={{ ...d(1.35), "--fl": "floatB" }}
                aria-hidden="true"
              >
                <div className="grid h-[clamp(40px,6.5svh,56px)] w-[clamp(40px,6.5svh,56px)] place-items-center rounded-md border border-folder-belong/50 bg-gradient-to-br from-folder-pilgrimage to-surface-base shadow-xl backdrop-blur-sm">
                  <span className="font-headline text-title-lg">
                    {h.tiles[1]}
                  </span>
                </div>
              </div>
              <div
                className="tile absolute bottom-[22%] left-[-10%] z-20"
                style={{ ...d(1.5), "--fl": "floatC" }}
                aria-hidden="true"
              >
                <div className="grid h-[clamp(36px,5.5svh,48px)] w-[clamp(36px,5.5svh,48px)] place-items-center rounded-md border border-violet/50 bg-gradient-to-br from-surface-purple to-surface-base text-violet shadow-xl backdrop-blur-sm">
                  <Icon n="draw" className="h-5 w-5" />
                </div>
              </div>
              <div
                className="e-down absolute right-[12%] top-[-4%] z-20 flex items-center gap-xs rounded-full border border-outline bg-surface-base/90 px-md py-sm shadow-lg backdrop-blur-md"
                style={d(1.7)}
                aria-hidden="true"
              >
                {["bg-primary", "bg-mint", "bg-violet", "bg-folder-pearl"].map(
                  (x) => (
                    <span key={x} className={`h-3 w-3 rounded-full ${x}`} />
                  ),
                )}
              </div>
              <svg
                className="e-draw pointer-events-none absolute -bottom-[2%] -right-[8%] z-20 h-auto w-[40%]"
                style={d(1.4)}
                viewBox="0 0 180 110"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="d"
                  pathLength="1"
                  d="M14 88 C 56 18, 118 96, 158 26"
                  stroke="#CBFF48"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="14"
                  y1="88"
                  x2="56"
                  y2="18"
                  stroke="#8BFFC0"
                  strokeDasharray="3 3"
                />
                <rect
                  x="10"
                  y="84"
                  width="8"
                  height="8"
                  fill="#09120F"
                  stroke="#CBFF48"
                  strokeWidth="2"
                />
                <circle cx="56" cy="18" r="3.5" fill="#8BFFC0" />
                <rect x="154" y="22" width="8" height="8" fill="#CBFF48" />
                <path
                  d="M164 32 L176 38 L170 42 L166 48 Z"
                  fill="#F0F0E9"
                  stroke="#09120F"
                />
              </svg>
            </div>
          </div>
        </div>
        <div
          className="e-up flex flex-wrap items-center justify-center gap-sm md:gap-md lg:justify-start"
          style={d(1.1)}
        >
          <a
            href={h.primary.href}
            className="shine relative inline-flex min-h-[44px] items-center justify-center gap-sm overflow-hidden rounded-full bg-gradient-to-r from-primary to-mint px-lg py-sm font-label text-label-lg text-on-primary transition-transform duration-[380ms] ease-spring hover:scale-[1.03] active:scale-[0.98] md:py-md"
          >
            <Icon n="grid" className="h-[18px] w-[18px]" />
            {h.primary.label}
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-outline bg-surface-base/70 px-lg py-sm font-label text-label-lg text-on-surface transition-colors duration-[380ms] hover:border-primary hover:text-primary md:py-md"
          >
            {h.secondary.label}
          </a>
        </div>
        {/* stats */}
        <div
          className="e-up mt-[clamp(8px,2svh,32px)] grid shrink-0 grid-cols-3 divide-x divide-outline rounded-lg border border-outline bg-surface-base/75 backdrop-blur-md"
          style={d(1.3)}
        >
          {STATS.map((x) => (
            <div
              key={x.label}
              className="flex flex-col items-center justify-center gap-xs p-[clamp(8px,1.6svh,24px)_8px] text-center md:flex-row md:gap-md md:p-[clamp(10px,2.2svh,24px)_24px] md:text-start"
            >
              {x.icon && (
                <Icon
                  n={x.icon}
                  className="h-5 w-5 text-primary/80 md:hidden"
                />
              )}
              <span className="font-headline text-[22px] font-bold tabular-nums leading-none tracking-[-0.02em] text-primary md:text-[clamp(26px,4.6svh,40px)]">
                <Counter value={x.value} suffix={x.suffix} />
              </span>
              <span className="font-body text-[11px] leading-tight text-on-surface-muted md:text-body-md">
                {x.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
