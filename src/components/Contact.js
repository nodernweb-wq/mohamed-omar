import Icon from "./Icon";

export default function Contact({ c, wa }) {
  const { CTA: k } = c;
  const words = k.title.split(" ");
  return (
    <section id="contact" aria-label={k.title} className="cv relative overflow-hidden border-b border-outline bg-surface py-section">
      <div className="anim-glow pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[540px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface-container/60 blur-3xl" aria-hidden="true" />
      <svg data-rv="draw" className="rv-draw pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 420" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path className="d" pathLength="1" d="M-40 340 C 320 120, 960 390, 1480 90" stroke="#CBFF48" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <circle cx="480" cy="222" r="5" fill="#CBFF48" /><circle cx="1020" cy="244" r="5" fill="#8BFFC0" />
      </svg>
      <div className="relative z-10 mx-auto flex max-w-[1320px] flex-col items-center gap-lg px-page-mobile text-center md:px-page-desktop">
        <h2 data-rv="words" className="rv-words flex flex-wrap justify-center gap-x-[.25em] text-balance font-display text-[clamp(36px,8vw,72px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
          {words.map((w, i) => <span key={i} className="mk"><span style={{ "--d": `${i * 0.12}s` }}>{w}</span></span>)}
        </h2>
        <p data-rv="up" data-d="2" className="max-w-xl font-body text-[16px] text-on-surface-muted md:text-body-lg">{k.text}</p>
        <a data-rv="scale" data-d="3" data-cursor href={wa} target="_blank" rel="noopener noreferrer" className="anim-pulse-cta shine relative inline-flex min-h-[56px] items-center justify-center gap-sm overflow-hidden rounded-full bg-gradient-to-r from-primary to-mint px-2xl py-md font-label text-title-md text-on-primary shadow-[0_0_40px_rgba(203,255,72,0.28)] transition-transform duration-[380ms] ease-spring hover:scale-[1.05]"><Icon n="chat" className="h-6 w-6" />{k.button}</a>
      </div>
    </section>
  );
}
