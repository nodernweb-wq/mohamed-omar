import Icon from "./Icon";

export default function Footer({ c }) {
  const { FOOTER: f } = c;
  return (
    <footer className="bg-surface-deep py-2xl">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-xl px-page-mobile md:px-page-desktop">
        <div data-rv="up" className="flex items-center justify-between gap-md border-t border-outline pt-lg">
          <span className="font-mono text-mono-sm uppercase text-on-surface-muted">{f.copyright}</span>
          <a href="#top" className="group inline-flex min-h-[44px] items-center gap-xs font-mono text-mono-sm uppercase text-primary transition-colors hover:text-mint"><span>{f.top}</span><Icon n="up" className="h-5 w-5 transition-transform group-hover:-translate-y-1" /></a>
        </div>
      </div>
    </footer>
  );
}
