export default function Process({ c }) {
  const { PROCESS: p } = c;
  const n = p.steps.length, pct = Math.min(100, (p.active / n) * 100);
  return (
    <section id="process" aria-label={p.title} className="cv border-b border-outline bg-surface-base py-section">
      <div className="mx-auto max-w-[1320px] px-page-mobile md:px-page-desktop">
        <div className="mb-2xl flex flex-col gap-xs">
          <span data-rv="left" className="font-mono text-mono-md uppercase text-primary">{p.badge}</span>
          <h2 data-rv="clip" className="font-display text-display-lg-mobile md:text-display-lg">{p.title}</h2>
          <p data-rv="up" data-d="1" className="max-w-xl font-body text-[15px] text-on-surface-muted md:text-body-lg">{p.text}</p>
        </div>
        <div data-rv="line" className="relative">
          <div className="absolute bottom-5 start-5 top-5 w-px bg-outline lg:inset-x-0 lg:bottom-auto lg:start-0 lg:top-5 lg:h-px lg:w-auto" aria-hidden="true">
            <div className="w-full bg-primary lg:hidden" style={{ height: `${pct}%` }} />
            <div className="rv-line hidden h-full bg-primary lg:block" style={{ width: `${pct}%` }} />
          </div>
          <ol className="relative z-10 grid gap-xl lg:grid-cols-6 lg:gap-lg">
            {p.steps.map((s, i) => {
              const on = i < p.active;
              return (
                <li key={s.title} data-rv="up" data-d={Math.min(i, 5) + 1} className="flex gap-md lg:flex-col lg:gap-xs">
                  <div className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-mono-sm lg:mb-xs ${on ? "bg-primary text-on-primary" : "border border-outline bg-surface-container text-on-surface-muted"}`}>
                    {String(i + 1).padStart(2, "0")}
                    {i === p.active - 1 && <span className="anim-ping absolute inset-0 rounded-full border border-primary" aria-hidden="true" />}
                  </div>
                  <div><h3 className={`font-headline text-title-md ${i === p.active - 1 ? "text-primary" : "text-on-surface"}`}>{s.title}</h3><p className="font-body text-body-md text-on-surface-muted">{s.text}</p></div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
