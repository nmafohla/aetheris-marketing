import { type FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  buildInquiryMailtoUrl,
  buildInquiryPlainText,
  hasInquiryErrors,
  type PilotInquiryErrors,
  validatePilotInquiry,
} from '../contact/inquiry';

export function ContactFooter(): React.JSX.Element {
  const [schoolName, setSchoolName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<PilotInquiryErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'email' | 'draft' | null>(null);

  const copyText = async (text: string, target: 'email' | 'draft'): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget(null), 2200);
    } catch {
      setStatusMessage(`Copy failed — please email ${SITE_CONFIG.contactEmail} directly.`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const input = { schoolName, email, note };
    const nextErrors = validatePilotInquiry(input);
    setErrors(nextErrors);
    if (hasInquiryErrors(nextErrors)) {
      setStatusMessage(null);
      return;
    }
    window.location.href = buildInquiryMailtoUrl(SITE_CONFIG.contactEmail, input);
    setStatusMessage(
      `Opened an email draft to ${SITE_CONFIG.contactEmail}. Using webmail? Click “Copy inquiry text” below.`,
    );
  };

  const canCopyDraft =
    schoolName.trim().length > 0 || email.trim().length > 0 || note.trim().length > 0;

  return (
    <>
      <section id="contact" className="scroll-mt-20 border-t border-hairline py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
              Pilot inquiry
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
              Talk to us about your school.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {SITE_CONFIG.companyName} will reply by email with pilot availability and a
              walkthrough for your head, bursar, and teachers.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-hairline bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Direct email
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="font-mono-tabular text-sm font-semibold text-brand-dark underline decoration-brand/40 underline-offset-2"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={() => void copyText(SITE_CONFIG.contactEmail, 'email')}
                  className="btn-press inline-flex min-h-9 items-center gap-1.5 rounded-full border border-hairline bg-canvas px-3 text-xs font-semibold text-ink hover:border-brand/40"
                >
                  {copiedTarget === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
              <p className="border-t border-hairline pt-3 text-xs text-ink-muted">
                Want to explore first?{' '}
                <a
                  href={SITE_CONFIG.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold text-ink underline decoration-ink/30 underline-offset-2"
                >
                  Open school.hakili.online
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-hairline bg-surface p-6 shadow-xs sm:p-7"
            >
              <div>
                <label htmlFor="school-name" className="block text-sm font-semibold text-ink">
                  School name
                </label>
                <input
                  id="school-name"
                  name="school"
                  type="text"
                  required
                  autoComplete="organization"
                  value={schoolName}
                  onChange={(e) => {
                    setSchoolName(e.target.value);
                    if (errors.schoolName) setErrors((p) => ({ ...p, schoolName: undefined }));
                  }}
                  aria-invalid={Boolean(errors.schoolName)}
                  placeholder="e.g. St. Mary’s Secondary School"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-brand focus:bg-surface focus:outline-none"
                />
                {errors.schoolName && (
                  <p className="mt-1 text-xs font-medium text-rose-700">{errors.schoolName}</p>
                )}
              </div>

              <div>
                <label htmlFor="school-email" className="block text-sm font-semibold text-ink">
                  Your email
                </label>
                <input
                  id="school-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="head@yourschool.ac.zw"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-brand focus:bg-surface focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-rose-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="school-note" className="block text-sm font-semibold text-ink">
                  What does your school need?
                </label>
                <textarea
                  id="school-note"
                  name="note"
                  rows={4}
                  required
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value);
                    if (errors.note) setErrors((p) => ({ ...p, note: undefined }));
                  }}
                  aria-invalid={Boolean(errors.note)}
                  placeholder="Approximate learner count, primary or secondary, and whether you want web + mobile."
                  className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-brand focus:bg-surface focus:outline-none"
                />
                {errors.note && (
                  <p className="mt-1 text-xs font-medium text-rose-700">{errors.note}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Compose email to Hakili Tech
                </button>
                {canCopyDraft && (
                  <button
                    type="button"
                    onClick={() =>
                      void copyText(buildInquiryPlainText({ schoolName, email, note }), 'draft')
                    }
                    className="btn-press inline-flex min-h-12 items-center gap-2 rounded-full border border-hairline bg-canvas px-5 text-sm font-semibold text-ink hover:border-brand/40"
                  >
                    {copiedTarget === 'draft' ? 'Inquiry copied' : 'Copy inquiry text'}
                  </button>
                )}
              </div>

              {statusMessage && (
                <p
                  role="status"
                  className="rounded-xl bg-brand-soft px-4 py-3 text-xs font-medium leading-relaxed text-brand-dark"
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-hairline bg-surface pb-[max(2rem,env(safe-area-inset-bottom))] pt-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display font-bold text-ink">{SITE_CONFIG.brandName}</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 {SITE_CONFIG.companyName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
            <a
              href={SITE_CONFIG.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink"
            >
              Live App
            </a>
            <a
              href={SITE_CONFIG.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink"
            >
              Built by hakili.co.zw
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
