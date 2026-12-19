import { describe, expect, it } from 'vitest';
import {
  applySamplePayment,
  computeLearnerBalance,
  computeTermTotals,
  formatUsd,
  formatZig,
  usdToZig,
  zigToUsd,
} from './math';
import { DEFAULT_ZIG_RATE, INITIAL_SAMPLE_LEARNERS } from './sampleData';

describe('dual-currency ledger math', () => {
  it('converts ZiG to USD and USD to ZiG accurately at 13.5', () => {
    expect(zigToUsd(1350, 13.5)).toBe(100);
    expect(usdToZig(50, 13.5)).toBe(675);
  });

  it('rejects non-positive exchange rates', () => {
    expect(() => zigToUsd(100, 0)).toThrow(RangeError);
    expect(() => usdToZig(100, -5)).toThrow(RangeError);
  });

  it('computes learner balance combining USD and ZiG payments', () => {
    const learner = INITIAL_SAMPLE_LEARNERS[0];
    if (!learner) throw new Error('Expected sample learner');

    const summary = computeLearnerBalance(learner, DEFAULT_ZIG_RATE);
    expect(summary.totalPaidUsd).toBe(550);
    expect(summary.balanceUsd).toBe(50);
    expect(summary.status).toBe('partial');
  });

  it('marks a learner paid when a ZiG payment settles the remaining balance', () => {
    const updated = applySamplePayment(INITIAL_SAMPLE_LEARNERS, 'STU001', 'ZiG', 675);
    const learner = updated[0];
    if (!learner) throw new Error('Expected updated learner');

    const summary = computeLearnerBalance(learner, DEFAULT_ZIG_RATE);
    expect(summary.balanceUsd).toBe(0);
    expect(summary.status).toBe('paid');
  });

  it('computes term totals across sample learners', () => {
    const totals = computeTermTotals(INITIAL_SAMPLE_LEARNERS, DEFAULT_ZIG_RATE);
    expect(totals.totalBilledUsd).toBe(2300);
    expect(totals.totalCollectedUsdEquiv).toBe(1500);
    expect(totals.totalOutstandingUsd).toBe(800);
    expect(totals.avgAttendancePct).toBe(92.7);
  });

  it('formats USD and ZiG consistently', () => {
    expect(formatUsd(50)).toBe('$50.00');
    expect(formatZig(1350)).toBe('1,350.00 ZiG');
  });
});
