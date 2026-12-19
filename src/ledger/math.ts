import type {
  CurrencyCode,
  LearnerBalanceSummary,
  PaymentStatus,
  SampleLearner,
  TermTotals,
} from './types';

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function assertPositiveRate(rate: number): void {
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new RangeError('Exchange rate must be a finite positive number.');
  }
}

export function zigToUsd(zigAmount: number, zigPerUsdRate: number): number {
  assertPositiveRate(zigPerUsdRate);
  if (!Number.isFinite(zigAmount) || zigAmount < 0) {
    throw new RangeError('ZiG amount must be a non-negative finite number.');
  }
  return roundMoney(zigAmount / zigPerUsdRate);
}

export function usdToZig(usdAmount: number, zigPerUsdRate: number): number {
  assertPositiveRate(zigPerUsdRate);
  if (!Number.isFinite(usdAmount) || usdAmount < 0) {
    throw new RangeError('USD amount must be a non-negative finite number.');
  }
  return roundMoney(usdAmount * zigPerUsdRate);
}

export function computeLearnerBalance(
  learner: SampleLearner,
  zigPerUsdRate: number,
): LearnerBalanceSummary {
  assertPositiveRate(zigPerUsdRate);
  const paidZigInUsd = zigToUsd(learner.paidZig, zigPerUsdRate);
  const totalPaidUsd = roundMoney(learner.paidUsd + paidZigInUsd);
  const balanceUsd = Math.max(0, roundMoney(learner.termFeeUsd - totalPaidUsd));
  const balanceZig = usdToZig(balanceUsd, zigPerUsdRate);

  let status: PaymentStatus = 'unpaid';
  if (balanceUsd === 0 && learner.termFeeUsd > 0) {
    status = 'paid';
  } else if (totalPaidUsd > 0) {
    status = 'partial';
  }

  return {
    paidUsd: roundMoney(learner.paidUsd),
    paidZig: roundMoney(learner.paidZig),
    paidZigInUsd,
    totalPaidUsd,
    balanceUsd,
    balanceZig,
    status,
  };
}

export function computeTermTotals(
  learners: readonly SampleLearner[],
  zigPerUsdRate: number,
): TermTotals {
  assertPositiveRate(zigPerUsdRate);

  let totalBilledUsd = 0;
  let totalPaidUsdDirect = 0;
  let totalPaidZigDirect = 0;
  let totalCollectedUsdEquiv = 0;
  let totalOutstandingUsd = 0;
  let attendanceSum = 0;
  let paidCount = 0;
  let partialCount = 0;
  let unpaidCount = 0;

  for (const learner of learners) {
    const summary = computeLearnerBalance(learner, zigPerUsdRate);
    totalBilledUsd += learner.termFeeUsd;
    totalPaidUsdDirect += summary.paidUsd;
    totalPaidZigDirect += summary.paidZig;
    totalCollectedUsdEquiv += Math.min(learner.termFeeUsd, summary.totalPaidUsd);
    totalOutstandingUsd += summary.balanceUsd;
    attendanceSum += learner.attendancePct;

    if (summary.status === 'paid') paidCount += 1;
    else if (summary.status === 'partial') partialCount += 1;
    else unpaidCount += 1;
  }

  const billed = roundMoney(totalBilledUsd);
  const collected = roundMoney(totalCollectedUsdEquiv);
  const collectionRatePct = billed > 0 ? Math.min(100, Math.round((collected / billed) * 100)) : 0;
  const avgAttendancePct =
    learners.length > 0 ? Math.round((attendanceSum / learners.length) * 10) / 10 : 0;

  return {
    totalBilledUsd: billed,
    totalPaidUsdDirect: roundMoney(totalPaidUsdDirect),
    totalPaidZigDirect: roundMoney(totalPaidZigDirect),
    totalCollectedUsdEquiv: collected,
    totalOutstandingUsd: roundMoney(totalOutstandingUsd),
    collectionRatePct,
    avgAttendancePct,
    paidCount,
    partialCount,
    unpaidCount,
  };
}

export function applySamplePayment(
  learners: readonly SampleLearner[],
  learnerId: string,
  currency: CurrencyCode,
  amount: number,
): SampleLearner[] {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new RangeError('Payment amount must be a positive finite number.');
  }

  return learners.map((learner) => {
    if (learner.id !== learnerId) return learner;
    if (currency === 'USD') {
      return { ...learner, paidUsd: roundMoney(learner.paidUsd + amount) };
    }
    return { ...learner, paidZig: roundMoney(learner.paidZig + amount) };
  });
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatZig(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${formatted} ZiG`;
}
