export interface PilotInquiryInput {
  readonly schoolName: string;
  readonly email: string;
  readonly note: string;
}

export interface PilotInquiryErrors {
  readonly schoolName?: string;
  readonly email?: string;
  readonly note?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePilotInquiry(input: PilotInquiryInput): PilotInquiryErrors {
  const errors: { schoolName?: string; email?: string; note?: string } = {};

  if (input.schoolName.trim().length < 2) {
    errors.schoolName = 'Enter your school name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Enter a valid email address so Hakili Tech can reply.';
  }

  if (input.note.trim().length < 10) {
    errors.note = 'Add a short note about your school size or what you need (10+ characters).';
  }

  return errors;
}

export function hasInquiryErrors(errors: PilotInquiryErrors): boolean {
  return Boolean(errors.schoolName || errors.email || errors.note);
}

export function buildInquiryPlainText(input: PilotInquiryInput): string {
  return [
    `School: ${input.schoolName.trim()}`,
    `Reply-to email: ${input.email.trim()}`,
    '',
    'Needs / pilot details:',
    input.note.trim(),
  ].join('\n');
}

export function buildInquiryMailtoUrl(recipientEmail: string, input: PilotInquiryInput): string {
  const subject = `Aetheris School OS pilot inquiry — ${input.schoolName.trim()}`;
  const body = buildInquiryPlainText(input);
  const params = new URLSearchParams({ subject, body });
  return `mailto:${recipientEmail}?${params.toString()}`;
}
