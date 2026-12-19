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
import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { SCREENSHOT_DATA } from '../data/screenshots';
import { computeTermTotals, formatUsd, formatZig } from '../ledger/math';
import type { SampleLearner } from '../ledger/types';

interface HeroSectionProps {
  readonly learners: readonly SampleLearner[];
  readonly zigRate: number;
}

const SHOWCASE_TABS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    src: SCREENSHOT_DATA.dashboard,
    alt: 'Aetheris School OS dashboard showing enrolled learners, attendance today and fees collected for Demo School',
    caption: 'Live school overview — enrolment, attendance and fee collection at a glance.',
  },
  {
    id: 'students',
    label: 'Students',
    src: SCREENSHOT_DATA.students,
    alt: 'Aetheris School OS students register with learner attendance, guardians and fee balances',
    caption: 'Every learner on one register — attendance, guardians, transport and fee balance.',
  },
  {
    id: 'classes',
    label: 'Classes & Timetable',
    src: SCREENSHOT_DATA.classes,
    alt: 'Aetheris School OS weekly timetable grid with colour-coded classes and class capacity',
    caption: 'Colour-coded weekly timetable with live class capacity for every grade.',
  },
  {
    id: 'fees',
    label: 'Fees & Payments',
    src: SCREENSHOT_DATA.fees,
    alt: 'Aetheris School OS fees and payments screen with USD and ZiG collections and outstanding fees',
    caption: 'Dual-currency bursar ledger — USD and ZiG collections, outstanding fees and reminders.',
  },
  {
    id: 'reports',
    label: 'Reports',
    src: SCREENSHOT_DATA.reports,
    alt: 'Aetheris School OS reports and analytics with pass rates, subject performance and grade distribution',
    caption: 'Reports & analytics — pass rates, subject performance and bursar insights.',
  },
] as const;

type ShowcaseTabId = (typeof SHOWCASE_TABS)[number]['id'];

export function HeroSection({ learners, zigRate }: HeroSectionProps): React.JSX.Element {
  const totals = computeTermTotals(learners, zigRate);
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>('dashboard');
  const activeShowcase = SHOWCASE_TABS.find((tab) => tab.id === activeTab) ?? SHOWCASE_TABS[0];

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

      {/* Real product screenshots from the live Demo School */}
      <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 md:pb-20 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            See the real thing
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Actual screenshots from the live Demo School on school.hakili.online — no mock-ups.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Product screenshots">
          {SHOWCASE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={
                activeTab === tab.id
                  ? 'btn-press rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-xs'
                  : 'btn-press rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-brand/40'
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <figure className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-surface shadow-md">
          <div className="flex items-center gap-1.5 border-b border-hairline px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-hairline" aria-hidden="true" />
            <span className="ml-3 font-mono-tabular text-[11px] text-ink-muted">
              school.hakili.online — {activeShowcase.label}
            </span>
          </div>
          <img
            src={activeShowcase.src}
            alt={activeShowcase.alt}
            className="block h-auto w-full"
            loading="lazy"
          />
          <figcaption className="border-t border-hairline px-4 py-3 text-center text-xs text-ink-muted sm:text-sm">
            {activeShowcase.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
