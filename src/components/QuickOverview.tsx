import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SectionLabel } from './KotelBrand';

interface QuickOverviewProps {
  onOpenInstantModal: (directionName?: string) => void;
}

/**
 * Компактный блок «Кого закрываем + ключевые условия» для рекламного переходника
 * 30% Текстура кожи #0B0B0E + кликабельные роли + 4 факта без лишней воды
 */
export const QuickOverview: React.FC<QuickOverviewProps> = ({ onOpenInstantModal }) => {
  const rolePills = [
    { label: 'Media Buyer (FB / Google)', tone: 'bg-[#9DFF00] text-black' },
    { label: 'Team Lead', tone: 'bg-white text-black' },
    { label: 'Команда под ключ', tone: 'bg-[#AEFF2C] text-black' },
    { label: 'Webview / PWA Dev', tone: 'bg-[#EAEAEA] text-black' },
    { label: 'Affiliate Manager', tone: 'bg-[#18181D] text-white border border-white/15' },
    { label: 'BDM', tone: 'bg-white text-black' },
    { label: 'VIP Retention', tone: 'bg-[#9DFF00] text-black' },
    { label: 'SEO / ASO Specialist', tone: 'bg-[#18181D] text-[#9DFF00] border border-[#9DFF00]/35' },
    { label: 'C-Level (CMO / COO)', tone: 'bg-[#EAEAEA] text-black' },
    { label: 'Motion Designer', tone: 'bg-[#18181D] text-white border border-white/15' },
  ];

  const facts = [
    {
      title: 'Собственная база 12 000+',
      desc: 'Живые профи в iGaming, которых нет на HH и в чатах.',
    },
    {
      title: 'Проверка трекеров до интервью',
      desc: 'Смотрим Keitaro / Binom, спенды и ROI по экрану.',
    },
    {
      title: 'Прямой хантинг из команд',
      desc: 'Достаем действующих топов под ваши ГЕО и бюджет.',
    },
    {
      title: 'Гарантия замены 31 день',
      desc: 'Бесплатная замена по NDA, если не сработались.',
    },
  ];

  return (
    <section id="directions" className="leather-surface py-12 md:py-16 relative w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-4">
          <div>
            <SectionLabel activeCount={2} text="Кого закрываем в iGaming" />
            <h2 className="font-display-kotel text-2xl sm:text-3xl font-extrabold uppercase leading-tight">
              <span className="display-gradient">Нажмите на роль —</span>{' '}
              <span className="text-[#9DFF00]">подберем под задачу</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/60 max-w-md">
            Клик по позиции сразу откроет быструю форму заявки с нужным направлением.
          </p>
        </div>

        {/* Clickable Role Pills */}
        <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-9">
          {rolePills.map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() => onOpenInstantModal(pill.label)}
              className={`${pill.tone} px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-tight cursor-pointer hover:scale-[1.03] active:scale-[0.98] shadow-md inline-flex items-center gap-1.5`}
            >
              <span>{pill.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </button>
          ))}
        </div>

        {/* 4 Concise Liquid Glass Proof Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {facts.map((fact) => (
            <div
              key={fact.title}
              className="liquid-glass liquid-glass-interactive rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Check className="w-4 h-4 text-[#9DFF00] shrink-0" />
                  <h3 className="text-sm font-bold text-white leading-snug">{fact.title}</h3>
                </div>
                <p className="text-xs text-white/65 leading-relaxed">{fact.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
