import React, { useState } from 'react';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickOverview } from './components/QuickOverview';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { InstantModal } from './components/InstantModal';

/**
 * Вариант А: Ультра-короткий рекламный переходник (2 экрана + Футер)
 * Чередование цветов: Hero (#000) -> QuickOverview (Leather) -> Contacts (#000) -> Footer (Leather)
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

      <Navbar minimalNav onOpenInstantModal={handleOpenInstantModal} />

      <main className="w-full max-w-full overflow-x-clip">
        <Hero onOpenInstantModal={(direction) => handleOpenInstantModal(direction)} />

        <QuickOverview onOpenInstantModal={(direction) => handleOpenInstantModal(direction)} />

        <ContactsSection surface="black" activeDots={3} onOpenInstantModal={handleOpenInstantModal} />
      </main>

      <Footer surface="leather" onOpenInstantModal={handleOpenInstantModal} />

      <InstantModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        presetTitle={presetTitle}
        presetDirection={presetDirection}
      />
    </div>
  );
}
