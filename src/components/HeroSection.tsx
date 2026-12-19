import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { computeTermTotals, formatUsd, formatZig } from '../ledger/math';
import type { SampleLearner } from '../ledger/types';

interface HeroSectionProps {
  readonly learners: readonly SampleLearner[];
  readonly zigRate: number;
}

export function HeroSection({ learners, zigRate }: HeroSectionProps): React.JSX.Element {
  const totals = computeTermTotals(learners, zigRate);

  return (
    <section className="hero-soft-wash border-b border-hairline">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <div className="lg:col-span-6">
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-[11px] font-semibold text-brand-dark sm:text-xs">
            <span>Web + iOS &amp; Android</span>
            <span aria-hidden="true">·</span>
            <span>Built for Zimbabwe</span>
          </p>

          <h1 className="font-display mt-5 text-4xl font-bold leading-[1.07] tracking-[-0.03em] text-ink sm:text-5xl">
            Every learner, every fee, one school OS.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Aetheris School OS connects your desktop bursar dashboard with a unified iPhone and
            Android app for teachers, students, and parents — all backed by one multi-tenant
            PostgreSQL register with USD and ZiG fees.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-xs hover:bg-brand-dark"
            >
              Open school.hakili.online
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#workspaces"
              className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full border border-hairline bg-surface px-6 text-sm font-semibold text-ink hover:border-brand/40"
            >
              Try live preview
              <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              Never holds or moves school fee money
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              One Flutter app for iOS &amp; Android
            </span>
          </div>
        </div>

        {/* Live 2026 Stitch App Shell Preview Card */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-md">
            <div className="flex items-center justify-between border-b border-hairline bg-surface px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand text-[11px] font-bold text-white">
                  A
                </span>
                <span className="text-xs font-bold text-ink">Demo School · Dashboard</span>
              </div>
              <span className="font-mono-tabular shrink-0 whitespace-nowrap rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
                1 USD = {zigRate.toFixed(1)} ZiG
              </span>
            </div>

            <div className="grid grid-cols-12 bg-canvas p-4">
              {/* Mini 2026 Light Sidebar */}
              <div className="col-span-3 hidden flex-col gap-1.5 rounded-xl border border-hairline bg-surface p-2.5 text-[11px] font-medium text-ink-muted sm:flex">
                <span className="rounded-lg bg-brand-soft px-2 py-1.5 font-semibold text-brand-dark">
                  Dashboard
                </span>
                <span className="px-2 py-1">Students</span>
                <span className="px-2 py-1">Timetable</span>
                <span className="px-2 py-1">Fees &amp; Pay</span>
                <span className="px-2 py-1">Reports</span>
              </div>

              {/* 4-KPI Grid matching school.hakili.online */}
              <div className="col-span-12 grid grid-cols-2 gap-2.5 sm:col-span-9 sm:pl-3">
                <div className="rounded-xl border border-hairline bg-surface p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-ink-muted">Enrolled</span>
                    <Users className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  </div>
                  <p className="font-mono-tabular mt-1 text-xl font-bold text-ink">
                    {learners.length}
                  </p>
                  <p className="text-[10px] text-ink-muted">Demo learners</p>
                </div>

                <div className="rounded-xl border border-hairline bg-surface p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-ink-muted">Attendance</span>
                    <CalendarCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  </div>
                  <p className="font-mono-tabular mt-1 text-xl font-bold text-ink">
                    {totals.avgAttendancePct.toFixed(1)}%
                  </p>
                  <p className="text-[10px] text-success">Daily register</p>
                </div>

                <div className="rounded-xl border border-hairline bg-surface p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-ink-muted">Fees Collected</span>
                    <TrendingUp className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  </div>
                  <p className="font-mono-tabular mt-1 text-lg font-bold text-brand-dark">
                    {formatUsd(totals.totalCollectedUsdEquiv)}
                  </p>
                  <p className="font-mono-tabular truncate text-[10px] text-ink-muted">
                    {formatUsd(totals.totalPaidUsdDirect)} + {formatZig(totals.totalPaidZigDirect)}
                  </p>
                </div>

                <div className="rounded-xl border border-amber-accent/45 bg-amber-soft/75 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-amber">Outstanding</span>
                    <AlertTriangle className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                  </div>
                  <p className="font-mono-tabular mt-1 text-lg font-bold text-amber">
                    {formatUsd(totals.totalOutstandingUsd)}
                  </p>
                  <p className="text-[10px] font-medium text-amber">
                    {totals.partialCount + totals.unpaidCount} balance(s) due
                  </p>
                </div>

                <div className="col-span-2 rounded-xl border border-hairline bg-surface p-3">
                  <div className="flex items-center justify-between text-[11px] font-medium text-ink-muted">
                    <span>Term collection vs target</span>
                    <span className="font-mono-tabular font-bold text-ink">
                      {totals.collectionRatePct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-300"
                      style={{ width: `${totals.collectionRatePct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
