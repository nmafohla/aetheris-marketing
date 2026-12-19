import { type KeyboardEvent, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { RATE_PRESETS } from '../ledger/sampleData';
import type { AttendanceMark, CurrencyCode, SampleLearner, WorkspaceRole } from '../ledger/types';
import {
  BursarRolePanel,
  ParentRolePanel,
  StudentRolePanel,
  TeacherRolePanel,
} from './WorkspaceRolePanels';

interface WorkspacesPreviewProps {
  readonly learners: readonly SampleLearner[];
  readonly zigRate: number;
  readonly isModified: boolean;
  readonly onRateChange: (nextRate: number) => void;
  readonly onRecordPayment: (learnerId: string, currency: CurrencyCode, amount: number) => void;
  readonly onReset: () => void;
}

const ROLE_TABS: readonly { readonly id: WorkspaceRole; readonly label: string }[] = [
  { id: 'bursar', label: 'Admin & Bursar' },
  { id: 'teacher', label: 'Teacher' },
  { id: 'student', label: 'Student' },
  { id: 'parent', label: 'Parent' },
];

export function WorkspacesPreview({
  learners,
  zigRate,
  isModified,
  onRateChange,
  onRecordPayment,
  onReset,
}: WorkspacesPreviewProps): React.JSX.Element {
  const [role, setRole] = useState<WorkspaceRole>('bursar');
  const [marks, setMarks] = useState<Record<string, AttendanceMark>>({
    STU001: 'present',
    STU002: 'present',
    STU003: 'late',
    STU004: 'present',
  });
  const shouldReduceMotion = useReducedMotion();

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % ROLE_TABS.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + ROLE_TABS.length) % ROLE_TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = ROLE_TABS.length - 1;
    else return;
    event.preventDefault();
    const target = ROLE_TABS[next];
    if (target) setRole(target.id);
  };

  const tinashe = learners[0];

  return (
    <section id="workspaces" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">
            One platform · Four role workspaces
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
            One database, tailored for every person at school.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Switch between the 4 role views below. Record a USD or ZiG payment as the Bursar, mark
            daily attendance as a Teacher, or inspect the live mobile view for Students and Parents.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-hairline bg-surface p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 border-b border-hairline pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Aetheris role workspaces"
              className="inline-flex flex-wrap rounded-full bg-surface-muted p-1"
            >
              {ROLE_TABS.map((tab, idx) => {
                const selected = role === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setRole(tab.id)}
                    onKeyDown={(e) => onTabKeyDown(e, idx)}
                    className={`relative min-h-10 rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
                      selected ? 'text-brand-dark' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="workspace-tab-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', bounce: 0, duration: 0.32 }
                        }
                        className="absolute inset-0 rounded-full bg-surface shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-ink-muted">Rate (1 USD):</span>
              <div className="inline-flex rounded-full border border-hairline bg-canvas p-0.5">
                {RATE_PRESETS.map((rate) => {
                  const active = rate === zigRate;
                  return (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => onRateChange(rate)}
                      aria-pressed={active}
                      className={`font-mono-tabular min-h-9 rounded-full px-3 text-xs font-semibold transition-colors ${
                        active ? 'bg-brand text-white' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {rate.toFixed(1)}
                    </button>
                  );
                })}
              </div>
              {isModified && (
                <button
                  type="button"
                  onClick={onReset}
                  className="btn-press inline-flex min-h-9 items-center gap-1 rounded-full border border-hairline bg-surface px-3 text-xs font-semibold text-ink-muted hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`panel-${role}`}
            aria-labelledby={`tab-${role}`}
            className="pt-6"
          >
            {role === 'bursar' && (
              <BursarRolePanel
                learners={learners}
                zigRate={zigRate}
                onRecordPayment={onRecordPayment}
              />
            )}
            {role === 'teacher' && (
              <TeacherRolePanel
                learners={learners}
                marks={marks}
                onMarkChange={(id, status) => setMarks((prev) => ({ ...prev, [id]: status }))}
              />
            )}
            {role === 'student' && tinashe && <StudentRolePanel learner={tinashe} />}
            {role === 'parent' && tinashe && (
              <ParentRolePanel learner={tinashe} zigRate={zigRate} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
