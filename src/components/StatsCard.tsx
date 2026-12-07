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
}

/**
 * Карточка метрики / подтверждения в стиле Liquid Glass (по референсу)
 */
export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  gradient = 'from-[#9DFF00]/25 to-[#68A800]/10',
  suffix = '%',
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card p-4 sm:p-5 rounded-2xl cursor-default"
    >
      <div className="flex items-center justify-between gap-3 relative z-10">
        <div className="min-w-0">
          <p className="text-[11px] sm:text-xs text-white/60 font-medium truncate">{title}</p>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5 tracking-tight font-display-kotel">
            {value}
          </h3>
          <p className="flex items-center gap-1 text-[11px] sm:text-xs text-[#9DFF00] mt-1 font-medium">
            <ArrowUpRight size={14} className="shrink-0" />
            <span>
              {change}
              {suffix}
            </span>
          </p>
        </div>

        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} border border-white/15 flex items-center justify-center shrink-0 shadow-inner`}
        >
          <Icon className="w-5 h-5 text-[#9DFF00]" />
        </div>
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
 * Экран подтверждения моментальной заявки с использованием StatsCard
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
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#9DFF00]/15 border border-[#9DFF00]/40 text-[#9DFF00] flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-base sm:text-lg font-bold text-white font-display-kotel leading-snug">
            {heading}
          </h4>
          <p className="text-xs sm:text-sm text-white/70 mt-1 leading-relaxed break-words">
            Менеджер напишет в Telegram <span className="text-[#9DFF00] font-semibold">{telegram}</span> и продублирует на{' '}
            <span className="text-white font-medium">{email}</span>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <StatsCard
          title="Ответ менеджера"
          value="15 мин"
          change="Онлайн"
          suffix=""
          icon={Clock}
          gradient="from-[#9DFF00]/25 to-[#68A800]/10"
        />
        <StatsCard
          title="База iGaming"
          value="12 000+"
          change="100"
          suffix="% живые профи"
          icon={Users}
          gradient="from-white/15 to-white/5"
        />
        <StatsCard
          title="Конфиденциальность"
          value="NDA"
          change="100"
          suffix="% приватно"
          icon={ShieldCheck}
          gradient="from-[#9DFF00]/20 to-white/5"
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
