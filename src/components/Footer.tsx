import React from 'react';
import { KotelCauldronMark } from './KotelBrand';

interface FooterProps {
  onOpenInstantModal: (direction?: string, title?: string) => void;
}

/**
 * Подвал сайта (30% Текстура кожи #0B0B0E — завершает чередование с #000000 Contacts)
 */
export const Footer: React.FC<FooterProps> = ({ onOpenInstantModal }) => {
  return (
    <footer className="leather-surface text-white py-10 sm:py-12 w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <KotelCauldronMark className="w-9 h-9" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display-kotel text-lg font-extrabold tracking-tight text-white">
                  KOTEL
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9DFF00] text-black font-black font-mono">
                  HR
                </span>
              </div>
              <p className="text-xs text-white/55 mt-0.5">
                B2B рекрутинговое агентство в iGaming · Только для работодателей
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-white/65 font-medium">
            <a href="#about" className="hover:text-[#9DFF00]">
              Подход
            </a>
            <a href="#directions" className="hover:text-[#9DFF00]">
              Позиции
            </a>
            <a href="#candidate-cooker" className="hover:text-[#9DFF00]">
              Бриф
            </a>
            <a href="#workflow" className="hover:text-[#9DFF00]">
              Этапы
            </a>
            <a href="#contacts" className="hover:text-[#9DFF00]">
              Контакты
            </a>
            <button
              type="button"
              onClick={() => onOpenInstantModal(undefined, 'Заявка на подбор')}
              className="text-[#9DFF00] hover:underline font-semibold cursor-pointer"
            >
              Оставить заявку
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/45">
          <div>© {new Date().getFullYear()} KOTEL HR AGENCY. Все права защищены.</div>
          <div>iGaming Recruiting · Keitaro &amp; Binom Verification</div>
        </div>
      </div>
    </footer>
  );
};
