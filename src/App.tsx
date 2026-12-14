/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useEffect, useState} from 'react';
import {CtaBanner} from './components/CtaBanner';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {InteractiveModals, ModalType} from './components/InteractiveModals';
import {MovementSection} from './components/MovementSection';
import {Navbar} from './components/Navbar';
import {ProcessSection} from './components/ProcessSection';
import {SolutionsSection} from './components/SolutionsSection';
import {SustainabilitySection} from './components/SustainabilitySection';

const TRACKED_SECTIONS = ['home', 'sustainability', 'solutions', 'process', 'movement'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [modalState, setModalState] = useState<{type: ModalType; topic?: string}>({
    type: null,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-30% 0px -55% 0px', threshold: 0.05}
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      setActiveSection(sectionId);
    }
  };

  const handleOpenModal = (type: Exclude<ModalType, null>, topic?: string) => {
    setModalState({type, topic});
  };

  return (
    <div className="min-h-screen bg-white text-[#141A15] flex flex-col">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenModal={(type) => handleOpenModal(type)}
      />

      <main className="flex-1">
        <HeroSection onGetStarted={() => handleOpenModal('contact')} />
        <SustainabilitySection />
        <SolutionsSection
          onSelectQuote={(solutionTitle) => handleOpenModal('contact', solutionTitle)}
        />
        <ProcessSection />
        <MovementSection onLearnMore={() => handleOpenModal('about')} />
        <CtaBanner onGetStarted={() => handleOpenModal('contact')} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenModal={(type, topic) => handleOpenModal(type, topic)}
      />

      <InteractiveModals
        modal={modalState.type}
        topic={modalState.topic}
        onClose={() => setModalState({type: null})}
        onSwitchToContact={(topic) => setModalState({type: 'contact', topic})}
      />
    </div>
  );
}
