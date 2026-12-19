import { useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { PilotFaqSection } from './components/PilotFaqSection';
import { RoadmapSection } from './components/RoadmapSection';
import { SiteHeader } from './components/SiteHeader';
import { WorkspacesPreview } from './components/WorkspacesPreview';
import { ZimbabweSection } from './components/ZimbabweSection';
import { applySamplePayment } from './ledger/math';
import { DEFAULT_ZIG_RATE, INITIAL_SAMPLE_LEARNERS } from './ledger/sampleData';
import type { CurrencyCode, SampleLearner } from './ledger/types';

export function App(): React.JSX.Element {
  const [learners, setLearners] = useState<readonly SampleLearner[]>(INITIAL_SAMPLE_LEARNERS);
  const [zigRate, setZigRate] = useState<number>(DEFAULT_ZIG_RATE);
  const [isModified, setIsModified] = useState<boolean>(false);

  const handleRateChange = (nextRate: number): void => {
    setZigRate(nextRate);
    setIsModified(nextRate !== DEFAULT_ZIG_RATE || learners !== INITIAL_SAMPLE_LEARNERS);
  };

  const handleRecordPayment = (learnerId: string, currency: CurrencyCode, amount: number): void => {
    setLearners((prev) => applySamplePayment(prev, learnerId, currency, amount));
    setIsModified(true);
  };

  const handleReset = (): void => {
    setLearners(INITIAL_SAMPLE_LEARNERS);
    setZigRate(DEFAULT_ZIG_RATE);
    setIsModified(false);
  };

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <HeroSection learners={learners} zigRate={zigRate} />
        <WorkspacesPreview
          learners={learners}
          zigRate={zigRate}
          isModified={isModified}
          onRateChange={handleRateChange}
          onRecordPayment={handleRecordPayment}
          onReset={handleReset}
        />
        <ZimbabweSection />
        <RoadmapSection />
        <PilotFaqSection />
        <ContactFooter />
      </main>
    </div>
  );
}
