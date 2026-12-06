/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TracksSection from './components/TracksSection';
import DatesSection from './components/DatesSection';
import GuidelinesSection from './components/GuidelinesSection';
import RegistrationSection from './components/RegistrationSection';
import CommitteeSection from './components/CommitteeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const SECTION_IDS = [
  'home',
  'tracks',
  'dates',
  'guidelines',
  'registration',
  'committee',
  'about',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedTrackId, setSelectedTrackId] = useState<number>(1);
  const [preselectedRegTrackId, setPreselectedRegTrackId] = useState<number | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-25% 0px -60% 0px',
          threshold: 0.05,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRegisterWithTrack = (trackId: number) => {
    setPreselectedRegTrackId(trackId);
    scrollToSection('registration');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#092F68]">
      <Navbar
        activeSection={activeSection}
        onSelectTrack={(trackId) => setSelectedTrackId(trackId)}
        onOpenRegister={() => scrollToSection('registration')}
      />

      <main className="flex-1">
        <HeroSection
          onOpenRegister={() => scrollToSection('registration')}
          onExploreTracks={() => scrollToSection('tracks')}
        />
        <TracksSection
          selectedTrackId={selectedTrackId}
          onSelectTrack={(trackId) => setSelectedTrackId(trackId)}
          onRegisterWithTrack={handleRegisterWithTrack}
        />
        <DatesSection />
        <GuidelinesSection />
        <RegistrationSection preselectedTrackId={preselectedRegTrackId} />
        <CommitteeSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
