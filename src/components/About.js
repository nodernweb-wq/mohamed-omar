import Image from "next/image";
import Tilt from "./Tilt";

const Br = ({ d, cls }) => <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`pointer-events-none absolute z-30 h-7 w-7 ${cls}`}><path d={d} stroke="#CBFF48" strokeWidth="2" /></svg>;

export default function About({ c }) {
  const { ABOUT: a } = c;
  const ring = a.ring || "";
  return (
    <section id="about" aria-label={a.title} className="cv border-b border-outline bg-surface-deep py-section">
      <div className="mx-auto grid max-w-[1320px] items-center gap-2xl px-page-mobile md:px-page-desktop lg:grid-cols-12">
        <div className="flex flex-col items-start gap-lg lg:col-span-7">
          <span data-rv="left" className="font-mono text-mono-md uppercase text-primary">{a.badge}</span>
          <h2 data-rv="clip" className="font-display text-display-lg-mobile md:text-display-lg">{a.title}</h2>
          <p data-rv="up" data-d="1" className="max-w-prose text-pretty font-body text-[16px] leading-[1.65] md:text-body-lg">{a.text}</p>
          <ul className="flex flex-wrap gap-sm pt-xs">
            {a.chips.map((x, i) => <li key={x} data-rv="scale" data-d={Math.min(i, 6) + 1} className="rounded-full border border-outline bg-surface-base px-md py-sm font-mono text-mono-sm uppercase text-on-surface-muted transition-colors hover:border-primary/60 hover:text-primary">{x}</li>)}
          </ul>
        </div>

        <div data-rv="right" className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
          <Tilt className="relative pb-5 pl-2 pr-5 pt-4">
            <div className="about-offset-frame pointer-events-none absolute inset-2 rounded-xl border border-primary/85" aria-hidden="true" />
            <Br d="M2 16V2H16" cls="left-0 top-0" /><Br d="M12 2H26V16" cls="right-0 top-0" /><Br d="M2 12V26H16" cls="bottom-0 left-0" /><Br d="M12 26H26V12" cls="bottom-0 right-0" />
            <div className="about-clip relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-outline bg-gradient-to-b from-surface to-surface-container shadow-[0_0_70px_rgba(203,255,72,0.14)]">
              <div className="about-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="anim-glow pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
              <Image src={a.photo.src} alt={a.photo.alt} fill sizes="(min-width:1024px) 440px, 90vw" quality={80} className="z-10 object-cover object-[50%_18%]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-surface via-surface/55 to-transparent" aria-hidden="true" />
            </div>
            <svg className="anim-orbit absolute -right-3 -top-1 z-30 h-24 w-24" viewBox="0 0 100 100" aria-hidden="true">
              <defs><path id="rc" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
              <circle cx="50" cy="50" r="48" fill="#09120F" stroke="#35423B" />
              <text fontFamily="var(--f-mono)" fontSize="8" letterSpacing="1.5" fill="#CBFF48"><textPath href="#rc">{ring}</textPath></text>
            </svg>
            <div className="anim-float-a absolute -left-3 top-16 z-30 rounded-md border border-outline bg-surface-base/85 px-md py-sm shadow-xl backdrop-blur-md md:-left-6"><span className="block font-mono text-mono-sm uppercase text-primary">{a.cards[0].label}</span><span className="font-label text-[14px] md:text-label-lg">{a.cards[0].value}</span></div>
            <div className="anim-float-b absolute -right-2 bottom-28 z-30 rounded-md border border-outline bg-surface-base/85 px-md py-sm shadow-xl backdrop-blur-md md:-right-4" style={{ animationDelay: ".06s" }}><span className="block font-mono text-mono-sm uppercase text-primary">{a.cards[1].label}</span><span className="font-label text-[14px] md:text-label-lg">{a.cards[1].value}</span></div>
            <div className="anim-float-c absolute -left-2 bottom-6 z-30 flex items-center gap-sm rounded-md border border-outline bg-surface-base/85 px-md py-sm shadow-xl backdrop-blur-md md:-left-4" style={{ animationDelay: ".12s" }}>
              <span className="font-mono text-mono-sm uppercase text-primary">{a.tools.label}</span>
              {a.tools.items.map((t) => <span key={t} className="rounded-xs border border-primary/40 bg-primary/10 px-sm py-[2px] font-mono text-mono-sm text-primary">{t}</span>)}
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}
