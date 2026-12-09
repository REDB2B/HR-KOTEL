import React, { useState } from 'react';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickOverview } from './components/QuickOverview';
import { TrustAndFaq } from './components/TrustAndFaq';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { InstantModal } from './components/InstantModal';

/**
 * Вариант Б: Рекламный переходник + снятие возражений (3 экрана + Футер)
 * Чередование цветов: Hero (#000) -> QuickOverview (Leather) -> FAQ (#000) -> Contacts (Leather) -> Footer (#000)
 */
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
      <IntroCurtain />

      <Navbar onOpenInstantModal={handleOpenInstantModal} />

      <main className="w-full max-w-full overflow-x-clip">
        <Hero onOpenInstantModal={(direction) => handleOpenInstantModal(direction)} />

        <QuickOverview onOpenInstantModal={(direction) => handleOpenInstantModal(direction)} />

        <TrustAndFaq onOpenInstantModal={handleOpenInstantModal} />

        <ContactsSection surface="leather" activeDots={3} onOpenInstantModal={handleOpenInstantModal} />
      </main>

      <Footer surface="black" onOpenInstantModal={handleOpenInstantModal} />

      <InstantModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        presetTitle={presetTitle}
        presetDirection={presetDirection}
      />
    </div>
  );
}
