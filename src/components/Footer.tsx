import React from 'react';
import { KotelCauldronMark } from './KotelBrand';

interface FooterProps {
  onOpenInstantModal: (direction?: string, title?: string) => void;
  surface?: 'black' | 'leather';
}

/**
 * Лаконичный подвал рекламного переходника
 */
export const Footer: React.FC<FooterProps> = ({ onOpenInstantModal, surface = 'leather' }) => {
  return (
    <footer
      className={`${
        surface === 'leather' ? 'leather-surface' : 'bg-black border-t border-white/[0.08]'
      } text-white py-8 sm:py-10 w-full max-w-full`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <KotelCauldronMark className="w-8 h-8" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display-kotel text-base font-extrabold tracking-tight text-white">
                  KOTEL
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#9DFF00] text-black font-black font-mono">
                  HR
                </span>
              </div>
              <p className="text-xs text-white/55 mt-0.5">
                B2B-найм в iGaming · Только для работодателей
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenInstantModal(undefined, 'Заявка на подбор')}
            className="text-xs text-[#9DFF00] hover:underline font-semibold cursor-pointer"
          >
            Оставить заявку на подбор →
          </button>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/45">
          <div>© {new Date().getFullYear()} KOTEL HR AGENCY. Все права защищены.</div>
          <div>iGaming Recruiting · Keitaro &amp; Binom Verification</div>
        </div>
      </div>
    </footer>
  );
};
