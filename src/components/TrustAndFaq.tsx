import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { SectionLabel } from './KotelBrand';

interface TrustAndFaqProps {
  onOpenInstantModal: (direction?: string, title?: string) => void;
}

/**
 * Блок 6: Вопросы и ответы (30% Текстура кожи #0B0B0E — контрастирует с #000000 Workflow и #000000 Contacts)
 */
export const TrustAndFaq: React.FC<TrustAndFaqProps> = ({ onOpenInstantModal }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const faqs = [
    {
      question: 'Вы работаете только с работодателями в iGaming или ищете работу соискателям?',
      answer:
        'Мы работаем исключительно в B2B-формате с владельцами команд, CPA-сетями и прямыми продуктами — закрываем позиции и собираем отделы под ключ. Соискателям работу не подбираем и резюме через этот лендинг не принимаем.',
    },
    {
      question: 'Как вы проверяете байеров на фейковые скриншоты и статистику?',
      answer:
        'Рекрутеры с опытом в арбитраже проводят технический скрининг с демонстрацией экрана: проверяем реальные трекеры (Keitaro, Binom), рекламные кабинеты, даты заливов, спенды и ROI до передачи контакта вам.',
    },
    {
      question: 'Сколько времени занимает показ первых кандидатов?',
      answer:
        'Первых релевантных кандидатов из закрытой базы показываем в течение 3–5 рабочих дней после короткого брифинга с менеджером. Средний срок закрытия позиции — 7–14 дней.',
    },
    {
      question: 'Какие направления внутри iGaming вы закрываете?',
      answer:
        'Байеры (FB, Google, ASO, SEO, PPC, In-App), тимлиды, фарм-отделы, разработчики PWA и Webview под обход модерации, Affiliate / BizDev менеджеры и C-Level для казино и беттинг-продуктов.',
    },
    {
      question: 'Что происходит, если кандидат не подошел на испытательном сроке?',
      answer:
        'Действует гарантия бесплатной замены на 31 календарный день. Если сотрудник уходит или не справляется с задачами, мы находим замену без дополнительных оплат.',
    },
  ];

  return (
    <section id="faq" className="leather-surface py-16 md:py-24 relative w-full max-w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SectionLabel activeCount={4} text="Частые вопросы" />
          <h2 className="font-display-kotel text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight">
            <span className="display-gradient">Ответы по условиям</span>{' '}
            <span className="text-[#9DFF00]">и гарантиям</span>
          </h2>
        </div>

        <div className="space-y-3.5 mb-10">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="liquid-glass rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none relative z-10"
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
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 pt-4 relative z-10">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="leather-card rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="text-base font-bold text-white">Остались вопросы по найму?</div>
            <div className="text-xs text-white/60 mt-0.5">
              Оставьте контакт — менеджер ответит в Telegram за 15–30 минут.
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenInstantModal(undefined, 'Задать вопрос')}
            className="btn-kotel-green px-6 py-3 text-xs font-extrabold uppercase rounded-xl flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Задать вопрос</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
