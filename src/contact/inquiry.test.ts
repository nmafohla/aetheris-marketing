import { describe, expect, it } from 'vitest';
import {
  buildInquiryMailtoUrl,
  buildInquiryPlainText,
  hasInquiryErrors,
  validatePilotInquiry,
} from './inquiry';

describe('pilot inquiry validation and formatting', () => {
  it('flags missing or invalid fields inline', () => {
    const errors = validatePilotInquiry({ schoolName: 'A', email: 'bad', note: 'short' });
    expect(hasInquiryErrors(errors)).toBe(true);
    expect(errors.schoolName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.note).toBeDefined();
  });

  it('builds a safe mailto link and plain-text copy', () => {
    const input = {
      schoolName: 'Harare High School',
      email: 'bursar@hararehigh.ac.zw',
      note: 'Looking to pilot Term 2 USD and ZiG fees for 650 learners.',
    };
    expect(hasInquiryErrors(validatePilotInquiry(input))).toBe(false);
    expect(buildInquiryMailtoUrl('marketing@hakili.co.zw', input)).toContain('Harare+High+School');
    expect(buildInquiryPlainText(input)).toContain('School: Harare High School');
  });
});
