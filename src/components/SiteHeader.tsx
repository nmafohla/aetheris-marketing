import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const NAV_LINKS = [
  { label: 'Workspaces', href: '#workspaces' },
  { label: 'Built for Zim', href: '#built-for-zim' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Pilot', href: '#pilot' },
] as const;

export function SiteHeader(): React.JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="site-header-glass sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#main"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-lg pr-2 text-ink no-underline"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-sm font-bold text-white shadow-xs"
          >
            A
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-ink">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] font-medium text-ink-muted">{SITE_CONFIG.strapline}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SITE_CONFIG.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-10 items-center gap-1 rounded-full border border-hairline bg-surface px-4 py-2 text-sm font-semibold text-ink hover:border-brand/40"
          >
            Open Live App
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="btn-press inline-flex min-h-10 items-center rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Book a pilot
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-sheet"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="btn-press inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-hairline bg-surface text-ink md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-sheet"
          className="border-t border-hairline bg-surface px-4 pb-6 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-ink hover:bg-surface-muted"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-hairline pt-4">
            <a
              href={SITE_CONFIG.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-press inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-hairline bg-canvas px-4 text-sm font-semibold text-ink"
            >
              Live App
              <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-press inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-4 text-sm font-semibold text-white"
            >
              Book a pilot
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
