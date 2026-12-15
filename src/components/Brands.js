import Image from "next/image";

const SHAPES = {
  circle: <circle cx="10" cy="10" r="7" />, square: <rect x="3" y="3" width="14" height="14" rx="3" />, triangle: <polygon points="10,2 18,17 2,17" />,
  diamond: <polygon points="10,2 18,10 10,18 2,10" />, ring: <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 4a4 4 0 110 8 4 4 0 010-8z" />, pill: <rect x="2" y="6" width="16" height="8" rx="4" />, grid: <path d="M4 4h5v5H4zm7 0h5v5h-5zM4 11h5v5H4zm7 0h5v5h-5z" />,
};

function Plate({ b }) {
  return (
    <div className="flex h-14 shrink-0 items-center gap-sm rounded-full border border-outline bg-surface-container/60 px-lg text-on-surface-muted transition-colors duration-300 hover:border-primary/60 hover:text-primary">
      {b.logo
        ? <Image src={b.logo} alt={b.name || ""} width={160} height={48} className="h-8 w-auto max-w-[160px] object-contain" />
        : <>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">{SHAPES[b.shape] || SHAPES.circle}</svg>
            {b.name && <span className="whitespace-nowrap font-mono text-mono-sm uppercase">{b.name}</span>}
          </>}
    </div>
  );
}
const Dot = () => <span className="mx-md h-1.5 w-1.5 shrink-0 self-center rounded-full bg-primary/70" aria-hidden="true" />;

export default function Brands({ c }) {
  const { BRANDS: b } = c;
  const items = b.items.filter((x) => x.logo || x.name);
  if (!items.length) return null;
  const set = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((x, i) => <div key={i} className="flex items-center"><Plate b={x} /><Dot /></div>)}
    </div>
  );
  return (
    <section id="brands" aria-label={b.label} className="cv overflow-hidden border-b border-outline bg-surface-deep py-2xl">
      <div className="mx-auto mb-xl flex max-w-[1320px] flex-col gap-sm px-page-mobile md:px-page-desktop">
        <span data-rv="left" className="font-mono text-mono-md uppercase text-primary">{b.label}</span>
        <p data-rv="up" data-d="1" className="max-w-2xl font-body text-[15px] text-on-surface-muted md:text-body-lg">{b.text}</p>
      </div>
      <div data-rv="up" data-d="2" className="marquee-row marquee-mask overflow-hidden py-sm" dir="ltr">
        <div className="marquee-track">{set(false)}{set(true)}{set(true)}{set(true)}</div>
      </div>
    </section>
  );
}
