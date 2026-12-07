import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from './KotelBrand';

interface AboutSectionProps {
  onOpenInstantModal: (direction?: string, title?: string) => void;
}

/**
 * Блок 2: Подход KOTEL (30% Текстура кожи #0B0B0E — контрастирует с #000000 Hero)
 */
export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenInstantModal }) => {
  const pillars = [
    {
      title: 'Собственная база 12 000+ профи',
      desc: 'Закрытая база действующих байеров, тимлидов, фармеров и разработчиков iGaming, которых нет в открытых каналах.',
    },
    {
      title: 'Хантинг из сильных команд',
      desc: 'Выходим напрямую на специалистов, которые уже льют в плюс, проверяем готовность к переходу и проводим первичный отбор.',
    },
    {
      title: 'Скрининг трекеров до интервью',
      desc: 'Смотрим реальные выгрузки Keitaro и Binom, спенды и гео по демонстрации экрана — отсеиваем фейковые кейсы до знакомства с вами.',
    },
    {
      title: 'Гарантия замены 31 день',
      desc: 'Если кандидат не подошел в первый месяц работы, бесплатно подбираем равноценную замену по договору.',
    },
  ];

  return (
    <section id="about" className="leather-surface py-16 md:py-24 relative w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left copy column matching kotel-agency.online */}
          <div className="lg:col-span-5">
            <SectionLabel activeCount={2} text="О подходе" id="about-label" />

            <h2 className="font-display-kotel text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight mb-5 uppercase">
              <span className="display-gradient">Котел кипит —</span>{' '}
              <span className="text-[#9DFF00]">поиск идёт</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-white/80 leading-relaxed">
              <p>
                С KOTEL вы получаете не пачку случайных резюме, а партнёра по найму, который закрывает сложные iGaming-роли под ключ.
              </p>
              <p className="text-white/55">
                Работаем на качество, а не количество: сокращаем время на поиск и отсев, чтобы вы занимались трафиком и ростом прибыли.
              </p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenInstantModal(undefined, 'Консультация по подбору')}
                className="btn-kotel-dark px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-tight inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Обсудить задачу с менеджером</span>
                <ArrowUpRight className="w-4 h-4 text-[#9DFF00]" />
              </button>
            </div>
          </div>

          {/* Right Liquid Glass 2x2 grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass liquid-glass-interactive rounded-2xl p-6 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9DFF00] shadow-[0_0_12px_#9DFF00]" />
                    <span className="text-[11px] font-mono text-white/40">0{idx + 1}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 leading-snug">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
