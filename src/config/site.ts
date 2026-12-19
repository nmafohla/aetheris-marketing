export interface SiteConfig {
  readonly brandName: string;
  readonly strapline: string;
  readonly companyName: string;
  readonly companyUrl: string;
  readonly demoUrl: string;
  readonly contactEmail: string;
}

function readOptionalEnv(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Aetheris School OS',
  strapline: 'Smart School, Better Future',
  companyName: 'Hakili Tech (Pvt) Ltd',
  companyUrl: 'https://hakili.co.zw',
  demoUrl: readOptionalEnv(import.meta.env.VITE_DEMO_URL, 'https://school.hakili.online'),
  contactEmail: readOptionalEnv(import.meta.env.VITE_CONTACT_EMAIL, 'marketing@hakili.co.zw'),
};

export interface ZimPillar {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly detail: string;
}

export const ZIM_PILLARS: readonly ZimPillar[] = [
  {
    id: 'dual-currency',
    tag: 'USD + ZiG Ledger',
    title: 'Dual-currency fees, reconciled in real time.',
    description:
      'Set your school’s exchange rate once. Payments in USD or ZiG via Cash, ContiPay, EcoCash, or Bank post directly to the same learner balance with both currencies visible.',
    detail: 'Append-only ledger entries — zero spreadsheet guesswork.',
  },
  {
    id: 'web-and-mobile',
    tag: 'Web + iOS & Android',
    title: 'One app for Admin, Teachers, Students, and Parents.',
    description:
      'Every role signs in to the same multi-tenant PostgreSQL database. Bursars manage ledgers on web, teachers mark daily registers on mobile, and parents view balances on their phone.',
    detail: 'Native Flutter app for iPhone and Android + desktop web workspace.',
  },
  {
    id: 'zimsec-context',
    tag: 'Academics & Reports',
    title: 'ZIMSEC pass rates, timetable, and printable report cards.',
    description:
      'Track term pass rates, flag below-target subjects automatically in amber, manage weekly colour-coded class timetables, and print clean single-student report cards.',
    detail: 'Attendance, marks, and collections sit in one calm workspace.',
  },
  {
    id: 'multi-school',
    tag: 'Tenant Isolation',
    title: 'Many schools, strictly isolated registers.',
    description:
      'Built with PostgreSQL Row-Level Security per school. Each school signs in to its own isolated register with role-scoped permissions and can never view another school’s data.',
    detail: 'Role-enforced access for Admin, Bursar, Teacher, Student, and Parent.',
  },
];

export const RELEASE_1_ITEMS: readonly string[] = [
  '2026 Light Web App (Dashboard, Students, Timetable, Fees, Reports)',
  'Unified Flutter mobile app for iPhone (iOS) & Android',
  'Role-based sign-in: Admin/Bursar, Teacher, Student, Parent',
  'USD & ZiG fee ledger with Cash, ContiPay, EcoCash, and Bank',
  '1-tap daily attendance register & exam marks entry',
  'Printable single-student report cards & official receipts',
  'School notices, parent circulars, and overdue reminders',
  'Multi-tenant PostgreSQL database with Row-Level Security',
];

export const AFTER_RELEASE_1_ITEMS: readonly string[] = [
  'ZIMRA fiscal device integration & accounting exports',
  'Automated timetable clash solver & staff load balancing',
  'ZIMSEC official export packs & transcripts',
  'Two-way parent messaging & WhatsApp utility alerts',
  'Offline-first mobile register sync for low-connectivity areas',
  'Shona, Ndebele, and USSD parent fee lookup',
];

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'web-mobile',
    question: 'Do the web app and the iPhone / Android app share the same database?',
    answer:
      'Yes. Both the desktop web app (school.hakili.online) and the unified Flutter mobile app connect to the exact same multi-tenant REST API and PostgreSQL database. When a teacher marks attendance or a bursar logs a payment, every authorised screen updates immediately.',
  },
  {
    id: 'live-fees',
    question: 'Does Aetheris hold or move school fee money?',
    answer:
      'No. Aetheris is a school register and dual-currency ledger. It records invoices, receipts, and USD/ZiG balances while funds remain in your school’s own bank accounts and cash office.',
  },
  {
    id: 'isolation',
    question: 'Can a teacher, student, or another school see private financial records?',
    answer:
      'No. Access is enforced on the server by role and school tenant. Teachers can mark attendance and grades but are blocked from Payroll and Cashbook. Students and parents see only their own linked learner record.',
  },
  {
    id: 'pilot-pricing',
    question: 'How does pilot pricing work for early schools?',
    answer:
      'Pricing is agreed per school before a pilot term begins, based on learner count and rollout scope. Email Hakili Tech below to schedule a walkthrough for your head and bursar.',
  },
];
