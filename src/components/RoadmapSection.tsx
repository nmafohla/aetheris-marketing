import { Check, Clock, Shield } from 'lucide-react';
import { AFTER_RELEASE_1_ITEMS, RELEASE_1_ITEMS } from '../config/site';

export function RoadmapSection(): React.JSX.Element {
  return (
    <section id="roadmap" className="scroll-mt-20 border-t border-hairline py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
            Product roadmap
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
            What’s ready today, and what comes next.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            The 2026 web app and unified Flutter mobile app are already connected to PostgreSQL.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand/25 bg-surface p-6 shadow-xs sm:p-7">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <h3 className="font-display text-lg font-bold text-ink">Ready for Pilot Release</h3>
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-dark">
                Release 1.0
              </span>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-ink">
              {RELEASE_1_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <h3 className="font-display text-lg font-bold text-ink">After Release 1.0</h3>
              <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink-muted">
                Next phases
              </span>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-ink">
              {AFTER_RELEASE_1_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink-muted"
                  >
                    <Clock className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-xl border border-hairline bg-surface px-5 py-4 text-sm text-ink">
          <Shield className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <p className="font-medium">
            Aetheris does not hold or move money. Every school keeps full control of its bank
            accounts and cash office.
          </p>
        </div>
      </div>
    </section>
  );
}
