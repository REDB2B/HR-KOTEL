import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { KotelCauldronMark } from './KotelBrand';

interface NavbarProps {
  onOpenInstantModal: (direction?: string, title?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInstantModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.9)]'
          : 'bg-black border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-3 group whitespace-nowrap shrink-0"
          aria-label="KOTEL HR — наверх"
        >
          <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-12">
            <KotelCauldronMark className="w-8 h-8 sm:w-9 sm:h-9" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display-kotel text-base sm:text-lg font-extrabold tracking-tight text-white">
                KOTEL
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9DFF00] text-black font-black font-mono tracking-wider uppercase">
                HR
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium text-white/55 tracking-wide hidden sm:inline-block">
              iGaming · B2B-подбор
            </span>
          </div>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/75">
          <a href="#about" className="hover:text-[#9DFF00] whitespace-nowrap">
            Подход
          </a>
          <a href="#directions" className="hover:text-[#9DFF00] whitespace-nowrap">
            Позиции
          </a>
          <a href="#candidate-cooker" className="hover:text-[#9DFF00] whitespace-nowrap">
            Бриф
          </a>
          <a href="#workflow" className="hover:text-[#9DFF00] whitespace-nowrap">
            Этапы
          </a>
          <a href="#contacts" className="hover:text-[#9DFF00] whitespace-nowrap">
            Контакты
          </a>
        </nav>

        {/* Actions (Desktop) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <span className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-medium text-white/70">
            Ru
          </span>
          <button
            type="button"
            onClick={() => onOpenInstantModal(undefined, 'Заявка на подбор')}
            className="btn-kotel-green px-5 py-2.5 text-xs font-extrabold uppercase tracking-tight rounded-xl cursor-pointer inline-flex items-center gap-1.5 min-h-[40px]"
          >
            <span>Оставить заявку</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInstantModal(undefined, 'Быстрая заявка')}
            className="btn-kotel-green px-3.5 py-2 text-xs font-extrabold rounded-xl whitespace-nowrap min-h-[38px]"
          >
            Заявка
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="w-10 h-10 flex items-center justify-center text-white bg-white/[0.05] hover:bg-white/[0.1] rounded-xl border border-white/10"
            aria-label="Открыть меню навигации"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#9DFF00]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#0A0A0C]/95 backdrop-blur-xl px-5 py-5 space-y-4">
          <div className="flex flex-col gap-1 text-sm font-medium text-white/85">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-white/[0.06] hover:text-[#9DFF00]"
            >
              Подход
            </a>
            <a
              href="#directions"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-white/[0.06] hover:text-[#9DFF00]"
            >
              Позиции в iGaming
            </a>
            <a
              href="#candidate-cooker"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-white/[0.06] hover:text-[#9DFF00]"
            >
              Быстрый бриф
            </a>
            <a
              href="#workflow"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-white/[0.06] hover:text-[#9DFF00]"
            >
              Этапы найма
            </a>
            <a
              href="#contacts"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-white/[0.06] hover:text-[#9DFF00]"
            >
              Контакты
            </a>
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInstantModal(undefined, 'Мобильная заявка');
              }}
              className="btn-kotel-green w-full py-3.5 text-xs font-extrabold uppercase rounded-xl flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Связаться с менеджером</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
