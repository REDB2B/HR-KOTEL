import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SectionLabel } from './KotelBrand';

interface DirectionsProps {
  onOpenInstantModal: (directionName?: string) => void;
}

/**
 * Блок 3: Позиции в iGaming (60% База #000000 + карточки в стиле Leather Texture + фирменные плашки ролей)
 */
export const Directions: React.FC<DirectionsProps> = ({ onOpenInstantModal }) => {
  const rolePills = [
    { label: 'Media Buyer (FB / Google)', tone: 'bg-[#9DFF00] text-black' },
    { label: 'Team Lead', tone: 'bg-white text-black' },
    { label: 'Webview / PWA Dev', tone: 'bg-[#AEFF2C] text-black' },
    { label: 'Affiliate Manager', tone: 'bg-[#EAEAEA] text-black' },
    { label: 'BDM', tone: 'bg-[#18181D] text-white border border-white/15' },
    { label: 'VIP Retention', tone: 'bg-[#9DFF00] text-black' },
    { label: 'SEO Specialist', tone: 'bg-white text-black' },
    { label: 'C-Level (CMO / COO)', tone: 'bg-[#18181D] text-[#9DFF00] border border-[#9DFF00]/35' },
    { label: 'PSP Manager', tone: 'bg-[#EAEAEA] text-black' },
    { label: 'Motion Designer', tone: 'bg-[#AEFF2C] text-black' },
  ];

  const cards = [
    {
      title: 'Media Buying & Залив трафика',
      modalKey: 'Media Buying & Залив трафика',
      time: '5–9 дней',
      subtitle: 'Соло-байеры, тимлиды и связчики под iGaming',
      desc: 'Закрываем FB, Google (Search/UAC), TikTok, In-App, ASO, SEO и PPC. Проверяем реальные выгрузки Keitaro/Binom, спенды и объем FTD.',
      roles: [
        'Senior FB / TikTok Buyer',
        'Google Ads & Search Lead',
        'ASO / In-App Specialist',
        'Team Lead медиабаинг-команды',
      ],
      featured: false,
    },
    {
      title: 'Сборка готовых команд & Фарминг',
      modalKey: 'Сборка готовых команд & Фарминг',
      time: '14–21 день',
      subtitle: 'Запуск отдела трафика под ключ',
      desc: 'Формируем с нуля сработанный юнит под гемблинг или беттинг: тимлид, байеры, фарм-отдел, креативщики и технический саппорт.',
      roles: [
        'Тимлид + 3–6 Senior байеров',
        'Тимлид фарминга аккаунтов',
        'Креативный моушн-отдел',
        'Технический саппорт заливов',
      ],
      featured: false,
    },
    {
      title: 'Технический Dev под арбитраж',
      modalKey: 'Технический Dev под арбитраж',
      time: '7–14 дней',
      subtitle: 'Инженеры под iGaming-инфраструктуру',
      desc: 'Разработчики PWA и Webview под прохождение модерации Apple/Google, клоакинг, трекеры, интеграции PSP и казино-бэкенд.',
      roles: [
        'iOS / Android Webview Dev',
        'Инженер клоакинга & PWA',
        'Full-Stack (Node / React / Python)',
        'DevOps инфраструктуры',
      ],
      featured: false,
    },
    {
      title: 'Affiliate & Business Development',
      modalKey: 'Affiliate & Business Development',
      time: '5–8 дней',
      subtitle: 'Менеджеры с живой базой вебов и реклов',
      desc: 'Люди, которые приводят качественный iGaming-трафик, договариваются о высоких капсах и строят VIP-ретеншн игроков.',
      roles: [
        'Senior Affiliate Manager',
        'Head of Affiliate',
        'Business Development Manager',
        'VIP Retention Lead',
      ],
      featured: false,
    },
    {
      title: 'Сложные ГЕО и связки в iGaming',
      modalKey: 'Тяжелая / нестандартная вертикаль',
      time: 'Индивидуально',
      subtitle: 'Хантинг редких специалистов под жесткие KPI',
      desc: 'Поиск команд под крипто-казино, закрытые Tier-1/LatAm продукты, жесткую модерацию и редкие источники трафика.',
      roles: [
        'Опыт прохождения жестких банов',
        'Только кандидаты с живыми пруфами',
        'Гарантия замены 31 день',
        'Полный NDA с первой минуты',
      ],
      featured: true,
    },
    {
      title: 'Executive Search & C-Level',
      modalKey: 'Executive Search & C-Level',
      time: '10–16 дней',
      subtitle: 'Топ-менеджмент для продуктов и ПП',
      desc: 'Точечный подбор руководителей уровня C-Level с подтвержденным трек-рекордом масштабирования iGaming-бизнесов.',
      roles: [
        'Chief Marketing Officer (CMO)',
        'Chief Operating Officer (COO)',
        'Chief Business Development Officer',
        'Head of Product / Head of Media',
      ],
      featured: false,
    },
  ];

  return (
    /* 60% База: чистый #000000 (контрастирует с Leather Texture секцией About) */
    <section id="directions" className="py-16 md:py-24 bg-black border-b border-white/[0.08] w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <SectionLabel activeCount={3} text="Что закрываем" />
            <h2 className="font-display-kotel text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight">
              <span className="display-gradient">Позиции в которых</span>{' '}
              <span className="text-[#9DFF00]">мы сильны</span>
            </h2>
          </div>
          <p className="text-sm text-white/60 max-w-md leading-relaxed">
            Нажмите на нужную роль или направление — откроется быстрая форма заявки для вашего менеджера.
          </p>
        </div>

        {/* Kotel-Agency inspired interactive floating role tags */}
        <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-12">
          {rolePills.map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() => onOpenInstantModal(pill.label)}
              className={`${pill.tone} px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-tight cursor-pointer hover:scale-[1.03] active:scale-[0.98] shadow-md`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* 6 Leather / Liquid Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card) => (
            <div
              key={card.modalKey}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                card.featured
                  ? 'liquid-glass liquid-glass-interactive border-[#9DFF00]/45'
                  : 'leather-card'
              }`}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-md ${
                      card.featured
                        ? 'bg-[#9DFF00] text-black'
                        : 'bg-white/[0.07] text-[#9DFF00] border border-white/10'
                    }`}
                  >
                    {card.time}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5 leading-snug">{card.title}</h3>
                <div className="text-xs font-medium text-[#B4F548] mb-3">{card.subtitle}</div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-5">{card.desc}</p>

                <div className="space-y-1.5 pt-4 border-t border-white/10 mb-6">
                  {card.roles.map((r) => (
                    <div key={r} className="flex items-center gap-2 text-xs text-white/85">
                      <Check className="w-3.5 h-3.5 text-[#9DFF00] shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenInstantModal(card.modalKey)}
                className={`relative z-10 w-full py-3 px-4 rounded-xl text-xs font-extrabold uppercase tracking-tight flex items-center justify-center gap-2 cursor-pointer ${
                  card.featured ? 'btn-kotel-green' : 'btn-kotel-dark'
                }`}
              >
                <span>Подобрать специалиста</span>
                <ArrowRight className={`w-3.5 h-3.5 ${card.featured ? 'text-black' : 'text-[#9DFF00]'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
