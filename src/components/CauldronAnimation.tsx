import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, ShieldCheck, Check } from 'lucide-react';
import { KotelCauldronMark } from './KotelBrand';
import { StatsCard } from './StatsCard';

/**
 * Премиальная витрина в стиле Obsidian + Leather Texture + Liquid Glass
 * (вместо мультяшного SVG-котла без обрезанных рамок и лишнего неона)
 */
export const CauldronAnimation: React.FC = () => {
  return (
    <div className="relative w-full max-w-[460px] mx-auto">
      {/* Мягкое атмосферное свечение без обрезания по квадрату */}
      <div
        className="pointer-events-none absolute -inset-10 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(157,255,0,0.16) 0%, rgba(157,255,0,0.04) 45%, transparent 72%)',
        }}
      />

      {/* Основная панель с текстурой матовой кожи */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="leather-card rounded-3xl p-5 sm:p-6 relative z-10 space-y-4"
      >
        {/* Верхняя строка статуса */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="liquid-glass w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
              <KotelCauldronMark className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display-kotel text-xs sm:text-sm font-bold text-white tracking-tight">
                KOTEL HR · IGAMING
              </div>
              <div className="text-[11px] text-white/55">Прямой найм в штат</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#9DFF00]/10 border border-[#9DFF00]/30 text-[11px] font-mono font-semibold text-[#9DFF00]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9DFF00] animate-pulse" />
            <span>Онлайн</span>
          </div>
        </div>

        {/* Карточки телеметрии (доработанный StatsCard в Liquid Glass) */}
        <div className="space-y-2.5">
          <StatsCard
            layout="row"
            title="Первые кандидаты в штат"
            value="3–5 дней"
            change="Шорт-лист с пруфами"
            suffix=""
            icon={Clock}
            gradient="from-[#9DFF00]/20 to-[#68A800]/5"
          />

          <StatsCard
            layout="row"
            title="Закрытая база iGaming"
            value="12 000+"
            change="Под любые источники трафика"
            suffix=""
            icon={Users}
            gradient="from-white/15 to-white/5"
          />

          <StatsCard
            layout="row"
            title="Гарантия бесплатной замены"
            value="31 день"
            change="По официальному NDA"
            suffix=""
            icon={ShieldCheck}
            gradient="from-[#9DFF00]/15 to-white/5"
          />
        </div>

        {/* Нижние проверенные теги ролей */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
          {['Keitaro / Binom скрининг', 'Solo & Team Lead', 'PWA / Webview Dev'].map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 border border-white/10 text-[11px] text-white/75"
            >
              <Check className="w-3 h-3 text-[#9DFF00] shrink-0" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
