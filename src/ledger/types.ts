export type WorkspaceRole = 'bursar' | 'teacher' | 'student' | 'parent';

export type PaymentStatus = 'paid' | 'partial' | 'unpaid';

export type CurrencyCode = 'USD' | 'ZiG';

export type AttendanceMark = 'present' | 'absent' | 'late';

export interface SampleLearner {
  readonly id: string;
  readonly name: string;
  readonly grade: string;
  readonly route: string;
  readonly attendancePct: number;
  readonly termFeeUsd: number;
  readonly paidUsd: number;
  readonly paidZig: number;
  readonly avgMarkPct: number;
}

export interface LearnerBalanceSummary {
  readonly paidUsd: number;
  readonly paidZig: number;
  readonly paidZigInUsd: number;
  readonly totalPaidUsd: number;
  readonly balanceUsd: number;
  readonly balanceZig: number;
  readonly status: PaymentStatus;
}

export interface TermTotals {
  readonly totalBilledUsd: number;
  readonly totalPaidUsdDirect: number;
  readonly totalPaidZigDirect: number;
  readonly totalCollectedUsdEquiv: number;
  readonly totalOutstandingUsd: number;
  readonly collectionRatePct: number;
  readonly avgAttendancePct: number;
  readonly paidCount: number;
  readonly partialCount: number;
  readonly unpaidCount: number;
}
