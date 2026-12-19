import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/site';

export function PilotFaqSection(): React.JSX.Element {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="pilot" className="scroll-mt-20 border-t border-hairline bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-ink px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
              Early schools
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              Pilot pricing, agreed per term.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Aetheris is onboarding its first pilot schools in Zimbabwe. Pricing is agreed directly
              with each school before the pilot term starts, covering web plus iOS &amp; Android.
            </p>
          </div>
          <div className="mt-6 shrink-0 lg:mt-0">
            <a
              href="#contact"
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              Ask about a pilot
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
              Common questions
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-ink">
              Straight answers before you book a walkthrough.
            </h3>
          </div>

          <div className="divide-y divide-hairline rounded-2xl border border-hairline bg-canvas lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink sm:px-6 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-brand-dark' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-5 pb-5 text-sm leading-relaxed text-ink-muted sm:px-6"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
