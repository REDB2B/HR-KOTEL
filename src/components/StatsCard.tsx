import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, ShieldCheck, Users, CheckCircle2, LucideIcon } from 'lucide-react';

export interface StatsCardProps {
  title: string;
  value: string;
  change: string | number;
  icon: LucideIcon;
  gradient?: string;
  suffix?: string;
  layout?: 'row' | 'tile';
}

/**
 * Карточка метрики в стиле Liquid Glass (без обрезания текста и переноса цифр)
 */
export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  gradient = 'from-[#9DFF00]/20 to-[#68A800]/5',
  suffix = '%',
  layout = 'row',
}) => {
  if (layout === 'tile') {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card p-4 sm:p-5 rounded-2xl cursor-default"
      >
        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-white/65 font-medium leading-snug">{title}</p>
            <div
              className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} border border-white/15 flex items-center justify-center shrink-0`}
            >
              <Icon className="w-4 h-4 text-[#9DFF00]" />
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-2 flex-wrap">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-display-kotel whitespace-nowrap">
              {value}
            </h3>
            <p className="flex items-center gap-1 text-xs text-[#9DFF00] font-medium whitespace-nowrap">
              <ArrowUpRight size={14} className="shrink-0" />
              <span>
                {change}
                {suffix}
              </span>
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card px-4 py-3.5 rounded-2xl cursor-default"
    >
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} border border-white/15 flex items-center justify-center shrink-0`}
          >
            <Icon className="w-4 h-4 text-[#9DFF00]" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-white leading-snug">{title}</p>
            <p className="flex items-center gap-1 text-[11px] sm:text-xs text-[#9DFF00] font-medium mt-0.5">
              <ArrowUpRight size={13} className="shrink-0" />
              <span>
                {change}
                {suffix}
              </span>
            </p>
          </div>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight font-display-kotel whitespace-nowrap shrink-0">
          {value}
        </h3>
      </div>
    </motion.div>
  );
};

interface LeadConfirmedPanelProps {
  telegram: string;
  email: string;
  heading?: string;
  onReset?: () => void;
  resetLabel?: string;
}

/**
 * Читаемый экран подтверждения заявки (аккуратные полноширинные строки без обрезания)
 */
export const LeadConfirmedPanel: React.FC<LeadConfirmedPanelProps> = ({
  telegram,
  email,
  heading = 'Заявка передана менеджеру',
  onReset,
  resetLabel = 'Отправить еще запрос',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-4"
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#9DFF00]/15 border border-[#9DFF00]/40 text-[#9DFF00] flex items-center justify-center shrink-0 mt-0.5">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-base sm:text-lg font-bold text-white font-display-kotel leading-snug">
            {heading}
          </h4>
          <p className="text-xs sm:text-sm text-white/70 mt-1.5 leading-relaxed break-words">
            Менеджер напишет в Telegram <span className="text-[#9DFF00] font-semibold">{telegram}</span> и продублирует на{' '}
            <span className="text-white font-medium">{email}</span>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        <StatsCard
          layout="row"
          title="Ответ менеджера"
          value="15 мин"
          change="Онлайн в Telegram"
          suffix=""
          icon={Clock}
          gradient="from-[#9DFF00]/20 to-[#68A800]/5"
        />
        <StatsCard
          layout="row"
          title="Закрытая база iGaming"
          value="12 000+"
          change="100"
          suffix="% с трекерами"
          icon={Users}
          gradient="from-white/15 to-white/5"
        />
        <StatsCard
          layout="row"
          title="Конфиденциальность"
          value="NDA"
          change="100"
          suffix="% приватно"
          icon={ShieldCheck}
          gradient="from-[#9DFF00]/15 to-white/5"
        />
      </div>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-white/55 hover:text-[#9DFF00] underline decoration-dotted cursor-pointer"
        >
          {resetLabel}
        </button>
      )}
    </motion.div>
  );
};
