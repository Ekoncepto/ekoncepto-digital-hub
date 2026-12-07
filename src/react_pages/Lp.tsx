import React from 'react';
import { useEkMotion } from '@/hooks/useEkMotion';
import { HeaderLp } from '@/components/sections/lp/HeaderLp';
import { HeroLp } from '@/components/sections/lp/HeroLp';
import { Footer } from '@/components/sections/Footer';
import ErrorBoundary from '@/components/common/ErrorBoundary';

// Reuse unchanged sections from the home — only the four conversion-critical
// sections (Header, Hero, SuccessCases, ContactCTA) are swapped for their -lp variants.
// MarketOverview is intentionally omitted on /lp: that section sells the e-commerce
// opportunity itself, but /lp targets warm leads who already sell on marketplaces.
// It stays on the home page where it serves organic/cold traffic and SEO.
import { WhatWeDoLp } from '@/components/sections/lp/WhatWeDoLp';
import SuccessCasesLp from '@/components/sections/lp/SuccessCasesLp';
import { Services } from '@/components/sections/Services';
import { DataLp } from '@/components/sections/lp/DataLp';
import { Process } from '@/components/sections/Process';
import { AboutLp } from '@/components/sections/lp/AboutLp';
import { ContactCTALp } from '@/components/sections/lp/ContactCTALp';
import { Faq } from '@/components/sections/Faq';

const Lp = () => {
  useEkMotion();

  return (
    <div className="ek-site">
      <HeaderLp />

      <main>
        <HeroLp />
        <ErrorBoundary>
          <WhatWeDoLp />
        </ErrorBoundary>
        <ErrorBoundary>
          <SuccessCasesLp />
        </ErrorBoundary>
        <ErrorBoundary>
          <Services />
        </ErrorBoundary>
        <ErrorBoundary>
          <DataLp />
        </ErrorBoundary>
        <ErrorBoundary>
          <Process />
        </ErrorBoundary>
        <ErrorBoundary>
          <AboutLp />
        </ErrorBoundary>
        <ErrorBoundary>
          <Faq />
        </ErrorBoundary>
        <ErrorBoundary>
          <ContactCTALp />
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
};

export default Lp;
