import { Bell, Bus, CheckCircle2, PlusCircle } from 'lucide-react';
import { computeLearnerBalance, formatUsd, formatZig } from '../ledger/math';
import { SAMPLE_SUBJECT_MARKS } from '../ledger/sampleData';
import type { AttendanceMark, CurrencyCode, PaymentStatus, SampleLearner } from '../ledger/types';

const STATUS_PILLS: Record<PaymentStatus, string> = {
  paid: 'bg-success-soft text-success',
  partial: 'bg-amber-soft text-amber',
  unpaid: 'bg-rose-50 text-rose-700',
};

export function BursarRolePanel({
  learners,
  zigRate,
  onRecordPayment,
}: {
  readonly learners: readonly SampleLearner[];
  readonly zigRate: number;
  readonly onRecordPayment: (learnerId: string, currency: CurrencyCode, amount: number) => void;
}): React.JSX.Element {
  return (
    <div className="divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface">
      {learners.map((learner) => {
        const summary = computeLearnerBalance(learner, zigRate);
        return (
          <div key={learner.id} className="grid gap-3 p-4 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-3">
              <p className="text-sm font-semibold text-ink">{learner.name}</p>
              <p className="font-mono-tabular text-xs text-ink-muted">
                {learner.id} · {learner.grade}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs sm:col-span-5">
              <div>
                <span className="block text-[11px] text-ink-muted">Term fee</span>
                <span className="font-mono-tabular font-semibold text-ink">
                  {formatUsd(learner.termFeeUsd)}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-ink-muted">Paid</span>
                <span className="font-mono-tabular font-medium text-ink">
                  {formatUsd(summary.paidUsd)}
                </span>
                <span className="font-mono-tabular block text-[11px] text-ink-muted">
                  {formatZig(summary.paidZig)}
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-ink-muted">Balance</span>
                <span
                  className={`font-mono-tabular font-semibold ${summary.balanceUsd > 0 ? 'text-amber' : 'text-success'}`}
                >
                  {formatUsd(summary.balanceUsd)}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-4 sm:justify-end">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_PILLS[summary.status]}`}
              >
                {summary.status}
              </span>
              {summary.balanceUsd > 0 && (
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => onRecordPayment(learner.id, 'USD', 50)}
                    className="btn-press inline-flex min-h-9 items-center gap-1 rounded-full bg-brand-soft px-3 text-xs font-semibold text-brand-dark hover:bg-brand hover:text-white"
                  >
                    <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    $50 USD
                  </button>
                  <button
                    type="button"
                    onClick={() => onRecordPayment(learner.id, 'ZiG', 675)}
                    className="btn-press inline-flex min-h-9 items-center gap-1 rounded-full bg-amber-soft px-3 text-xs font-semibold text-amber hover:bg-amber-accent hover:text-ink"
                  >
                    <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    675 ZiG
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function TeacherRolePanel({
  learners,
  marks,
  onMarkChange,
}: {
  readonly learners: readonly SampleLearner[];
  readonly marks: Record<string, AttendanceMark>;
  readonly onMarkChange: (learnerId: string, status: AttendanceMark) => void;
}): React.JSX.Element {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-7">
        {learners.map((learner) => {
          const current = marks[learner.id] ?? 'present';
          return (
            <div
              key={learner.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas p-3.5"
            >
              <div>
                <p className="text-sm font-semibold text-ink">{learner.name}</p>
                <p className="text-xs text-ink-muted">
                  {learner.grade} · {learner.attendancePct.toFixed(1)}% term attendance
                </p>
              </div>
              <div className="inline-flex rounded-full border border-hairline bg-surface p-0.5">
                {(['present', 'absent', 'late'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onMarkChange(learner.id, status)}
                    className={`min-h-8 rounded-full px-3 text-xs font-semibold capitalize ${
                      current === status
                        ? status === 'present'
                          ? 'bg-brand text-white'
                          : 'bg-amber-accent text-ink'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="rounded-xl border border-hairline bg-canvas p-5 lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
          Teacher Mobile &amp; Web
        </p>
        <ul className="mt-3 space-y-3 text-sm text-ink">
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>1-tap morning attendance register on iPhone, Android, or desktop.</span>
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>Enter subject marks directly into printable term report cards.</span>
          </li>
          <li className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>Strict server RBAC: teachers cannot access Payroll or Cashbook.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function StudentRolePanel({
  learner,
}: {
  readonly learner: SampleLearner;
}): React.JSX.Element {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="space-y-3 lg:col-span-7">
        <div className="rounded-xl border border-hairline bg-canvas p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-ink-muted">Student Portal · Results</p>
              <p className="text-base font-bold text-ink">{learner.name}</p>
            </div>
            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-dark">
              {learner.grade} · Avg {learner.avgMarkPct}%
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {SAMPLE_SUBJECT_MARKS.map((item) => (
              <div key={item.subject}>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-ink">{item.subject}</span>
                  <span className="font-mono-tabular font-semibold text-brand-dark">
                    {item.mark}%
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${item.mark}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-3 lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
          Student Mobile Workspace
        </p>
        <p className="text-sm leading-relaxed text-ink-muted">
          Learners sign in on iOS or Android to view their own timetable, term results, attendance
          percentage, and school notices — strictly isolated to their own account.
        </p>
      </div>
    </div>
  );
}

export function ParentRolePanel({
  learner,
  zigRate,
}: {
  readonly learner: SampleLearner;
  readonly zigRate: number;
}): React.JSX.Element {
  const summary = computeLearnerBalance(learner, zigRate);
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-6">
        <div className="mx-auto max-w-sm rounded-3xl border border-hairline bg-canvas p-4 shadow-sm">
          <div className="rounded-2xl bg-surface p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-ink-muted">Parent App · iOS &amp; Android</p>
                <p className="text-base font-bold text-ink">{learner.name}</p>
              </div>
              <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-dark">
                {learner.grade}
              </span>
            </div>
            <div
              className={`mt-4 rounded-xl p-4 ${summary.balanceUsd > 0 ? 'border border-amber-accent/40 bg-amber-soft text-amber' : 'bg-success-soft text-success'}`}
            >
              <p className="text-xs font-semibold">Outstanding term balance</p>
              <p className="font-mono-tabular mt-1 text-3xl font-bold">
                {formatUsd(summary.balanceUsd)}
              </p>
              <p className="font-mono-tabular mt-1 text-xs">
                Approx. {formatZig(summary.balanceZig)} at {zigRate.toFixed(1)}
              </p>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Paid in USD</dt>
                <dd className="font-mono-tabular font-semibold text-ink">
                  {formatUsd(summary.paidUsd)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Paid in ZiG</dt>
                <dd className="font-mono-tabular font-semibold text-ink">
                  {formatZig(summary.paidZig)}
                </dd>
              </div>
            </dl>
            <div className="mt-4 space-y-1.5 border-t border-hairline pt-3 text-xs text-ink-muted">
              <p className="flex items-center gap-2">
                <Bus className="h-3.5 w-3.5 text-brand" />
                <span>{learner.route}</span>
              </p>
              <p className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 text-brand" />
                <span>ContiPay payment reference &amp; circulars in one place.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-3 lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
          Parent Portal
        </p>
        <h3 className="font-display text-2xl font-bold text-ink">
          Clear USD &amp; ZiG statements on the parent’s own phone.
        </h3>
        <p className="text-sm leading-relaxed text-ink-muted">
          Record a payment in the Admin &amp; Bursar tab above and switch back here — the parent
          balance updates live from the same register.
        </p>
      </div>
    </div>
  );
}
