import type { SampleLearner } from './types';

export const DEFAULT_ZIG_RATE = 13.5;

export const RATE_PRESETS: readonly number[] = [13.5, 14.0, 15.0];

export const INITIAL_SAMPLE_LEARNERS: readonly SampleLearner[] = [
  {
    id: 'STU001',
    name: 'Tinashe Moyo',
    grade: 'Grade 7A',
    route: 'Route A · Chitungwiza',
    attendancePct: 96.2,
    termFeeUsd: 600,
    paidUsd: 450,
    paidZig: 1350,
    avgMarkPct: 84.6,
  },
  {
    id: 'STU002',
    name: 'Nyasha Dube',
    grade: 'Grade 6B',
    route: 'Route B · Borrowdale',
    attendancePct: 98.5,
    termFeeUsd: 600,
    paidUsd: 600,
    paidZig: 0,
    avgMarkPct: 91.3,
  },
  {
    id: 'STU003',
    name: 'Tafadzwa Mutasa',
    grade: 'Grade 5A',
    route: 'Day Scholar · Highlands',
    attendancePct: 91.0,
    termFeeUsd: 500,
    paidUsd: 200,
    paidZig: 2025,
    avgMarkPct: 71.7,
  },
  {
    id: 'STU004',
    name: 'Melissa Sibanda',
    grade: 'Grade 6A',
    route: 'Route A · Chitungwiza',
    attendancePct: 85.0,
    termFeeUsd: 600,
    paidUsd: 0,
    paidZig: 0,
    avgMarkPct: 58.5,
  },
];

export const SAMPLE_SUBJECT_MARKS: readonly { readonly subject: string; readonly mark: number }[] =
  [
    { subject: 'Mathematics', mark: 85 },
    { subject: 'General Science', mark: 90 },
    { subject: 'Social Studies', mark: 88 },
    { subject: 'Shona Language', mark: 82 },
    { subject: 'English Language', mark: 78 },
  ];
