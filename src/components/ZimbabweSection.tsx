import { Building2, Coins, GraduationCap, Smartphone } from 'lucide-react';
import { ZIM_PILLARS } from '../config/site';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'dual-currency': Coins,
  'web-and-mobile': Smartphone,
  'zimsec-context': GraduationCap,
  'multi-school': Building2,
};

export function ZimbabweSection(): React.JSX.Element {
  return (
    <section
      id="built-for-zim"
      className="scroll-mt-20 border-t border-hairline bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
            Built for Zimbabwe
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
            Designed for how Zimbabwean schools actually operate.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {ZIM_PILLARS.map((pillar, index) => {
            const Icon = ICONS[pillar.id] ?? Coins;
            const spanClass = index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <article
                key={pillar.id}
                className={`flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-6 sm:p-7 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-semibold text-ink-muted">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-hairline pt-3.5 text-xs font-semibold text-ink">
                  {pillar.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
