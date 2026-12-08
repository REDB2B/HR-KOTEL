import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionLabel } from './KotelBrand';

interface TrustAndFaqProps {
  onOpenInstantModal?: (direction?: string, title?: string) => void;
}

/**
 * Компактный блок снятия возражений (для 3-экранного варианта)
 * 60% База #000000 + карточки .leather-card (контрастирует с QuickOverview и ContactsSection на leather-surface)
 */
export const TrustAndFaq: React.FC<TrustAndFaqProps> = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const faqs = [
    {
      question: 'Вы работаете только с работодателями в iGaming или ищете работу соискателям?',
      answer:
        'Работаем исключительно в B2B-формате с владельцами команд, партнерками и прямыми продуктами. Соискателям работу не ищем и резюме через этот сайт не принимаем.',
    },
    {
      question: 'Как проверяете кандидатов и статы перед показом?',
      answer:
        'Проводим технический скрининг по демонстрации экрана: проверяем живые трекеры (Keitaro, Binom), спенды, ГЕО и реальные заливы до знакомства с вами.',
    },
    {
      question: 'Какие сроки показа кандидатов и какая гарантия?',
      answer:
        'Первые проверенные профили показываем за 3–5 рабочих дней. После выхода сотрудника действует бесплатная замена на 31 день по NDA.',
    },
  ];

  return (
    <section id="faq" className="py-14 md:py-18 bg-black border-b border-white/[0.08] w-full max-w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-9">
          <SectionLabel activeCount={3} text="Частые вопросы" />
          <h2 className="font-display-kotel text-2xl sm:text-3xl font-extrabold uppercase leading-tight">
            <span className="display-gradient">Главное об условиях</span>{' '}
            <span className="text-[#9DFF00]">за 30 секунд</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="leather-card rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none relative z-10"
                >
                  <span className="text-sm sm:text-base font-semibold text-white hover:text-[#9DFF00] leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 text-white/80 flex items-center justify-center transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#9DFF00] border-[#9DFF00]/40' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 pt-3.5 relative z-10">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
