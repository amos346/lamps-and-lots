/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback } from 'react';
import { CollectionsSection } from './components/CollectionsSection';
import { ConsultationSection } from './components/ConsultationSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ElectricalSection } from './components/ElectricalSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessTestimonialsSection } from './components/ProcessTestimonialsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  const handleNavigate = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#181715]">
      <Navbar onNavigate={handleNavigate} />

      <main>
        {/* Section 1: Hero with text directly over chandelier photography */}
        <HeroSection onNavigate={handleNavigate} />

        {/* Section 2: Curated Chandelier & Luminaires Catalogue */}
        <CollectionsSection />

        {/* Section 3: Electrical Engineering & Smart Dimming Systems */}
        <ElectricalSection />

        {/* Section 4: Craftsmanship, Materials & Quantitative Proof */}
        <CraftsmanshipSection />

        {/* Section 5: Signature Architectural Commissions */}
        <ProjectsSection />

        {/* Section 6: Four-Stage Process & Attributable Client Testimonials */}
        <ProcessTestimonialsSection />

        {/* Section 7: Showroom Consultation & Quiet Footer */}
        <ConsultationSection onNavigate={handleNavigate} />
      </main>

      {/* Expandable Floating WhatsApp Concierge targeting 0803 304 3089 */}
      <WhatsAppWidget />
    </div>
  );
}
