import React, { useState } from 'react';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { Directions } from './components/Directions';
import { CandidateCooker } from './components/CandidateCooker';
import { Workflow } from './components/Workflow';
import { TrustAndFaq } from './components/TrustAndFaq';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { InstantModal } from './components/InstantModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetTitle, setPresetTitle] = useState<string | undefined>();
  const [presetDirection, setPresetDirection] = useState<string | undefined>();

  const handleOpenInstantModal = (direction?: string, title?: string) => {
    setPresetDirection(direction);
    setPresetTitle(title);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#9DFF00] selection:text-black overflow-x-clip w-full max-w-full relative">
      {/* Быстрая шторка загрузки с плавной доводкой */}
      <IntroCurtain />

      {/* Шапка */}
      <Navbar onOpenInstantModal={handleOpenInstantModal} />

      {/* Контент: строгое чередование 60% Obsidian (#000) / 30% Leather (#0B0B0E) + Liquid Glass / 10% Pistachio */}
      <main className="w-full max-w-full overflow-x-clip">
        <Hero onOpenInstantModal={(direction) => handleOpenInstantModal(direction)} />

        <AboutSection onOpenInstantModal={handleOpenInstantModal} />

        <Directions onOpenInstantModal={(direction) => handleOpenInstantModal(direction)} />

        <CandidateCooker onSuccessSubmit={(_tg, _email) => {}} />

        <Workflow onOpenInstantModal={() => handleOpenInstantModal()} />

        <TrustAndFaq onOpenInstantModal={handleOpenInstantModal} />

        <ContactsSection onOpenInstantModal={handleOpenInstantModal} />
      </main>

      {/* Подвал */}
      <Footer onOpenInstantModal={handleOpenInstantModal} />

      {/* Плавное Liquid Glass окно быстрой заявки */}
      <InstantModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        presetTitle={presetTitle}
        presetDirection={presetDirection}
      />
    </div>
  );
}
