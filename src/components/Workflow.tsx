import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from './KotelBrand';

interface WorkflowProps {
  onOpenInstantModal: () => void;
}

/**
 * Блок 5: Этапы найма (60% База #000000 + шаги Liquid Glass как на kotel-agency.online)
 */
export const Workflow: React.FC<WorkflowProps> = ({ onOpenInstantModal }) => {
  const steps = [
    {
      num: '01',
      title: 'Знакомство и брифинг',
      time: '15 минут',
      desc: 'Обсуждаем кого нужно нанять, требуемый стек, ГЕО, бюджет и формат работы. Фиксируем портрет кандидата.',
    },
    {
      num: '02',
      title: 'Поиск и проверка статов',
      time: '48–72 часа',
      desc: 'Подключаем базу 12 000+ iGaming-специалистов. Проверяем трекеры Keitaro/Binom, спенды и отсеиваем лишнее.',
    },
    {
      num: '03',
      title: 'Презентация шорт-листа',
      time: '3–5 дней',
      desc: 'Передаём 3–5 релевантных кандидатов, готовых к вашим условиям. Помогаем с интервью и согласованием оффера.',
    },
    {
      num: '04',
      title: 'Выход в штат и гарантия',
      time: '31 день',
      desc: 'Сопровождаем специалиста до выхода в команду. Если в первый месяц не сработались — бесплатно меняем по договору.',
    },
  ];

  return (
    <section id="workflow" className="py-16 md:py-24 bg-black border-b border-white/[0.08] w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <SectionLabel activeCount={4} text="Этапы найма" />
          <h2 className="font-display-kotel text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight">
            <span className="display-gradient">Как работаем от заявки</span>{' '}
            <span className="text-[#9DFF00]">до выхода кандидата</span>
          </h2>
          <p className="text-sm text-white/60 mt-3 leading-relaxed max-w-xl">
            Прозрачный процесс без долгих согласований: от погружения в задачи команды до выхода сотрудника.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {steps.map((st) => (
            <div
              key={st.num}
              className="liquid-glass liquid-glass-interactive rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-display-kotel text-2xl font-extrabold text-[#9DFF00]">
                    {st.num}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-white/75 bg-white/[0.06] px-2.5 py-1 rounded-md border border-white/10">
                    {st.time}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">{st.title}</h3>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Clean CTA strip */}
        <div className="leather-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display-kotel text-lg sm:text-xl font-bold text-white mb-1.5">
              Нужны проверенные кадры в команду?
            </h3>
            <p className="text-xs sm:text-sm text-white/65">
              Оставьте Telegram — менеджер свяжется за 15 минут и запустит подбор.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenInstantModal}
            className="btn-kotel-green px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase rounded-xl whitespace-nowrap cursor-pointer flex items-center gap-2 shrink-0"
          >
            <span>Оставить заявку</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
