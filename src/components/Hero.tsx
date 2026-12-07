import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { CauldronAnimation } from './CauldronAnimation';
import { SectionLabel } from './KotelBrand';
import { LeadConfirmedPanel } from './StatsCard';
import { validateTelegramUsername } from '../utils/telegramValidation';
import { sendLeadToGoogleScript } from '../utils/leadSender';

interface HeroProps {
  onOpenInstantModal: (direction?: string, title?: string) => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const [telegram, setTelegram] = useState('');
  const [email, setEmail] = useState('');
  const [isEmployer, setIsEmployer] = useState(false);
  const [employerError, setEmployerError] = useState(false);
  const [showCandidateNotice, setShowCandidateNotice] = useState(false);
  const [tgError, setTgError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateTelegramUsername(telegram);
    if (!validation.isValid) {
      setTgError(validation.error || 'Введите юзернейм через @');
      return;
    }
    setTgError(null);

    if (!email.trim()) return;

    if (!isEmployer) {
      setEmployerError(true);
      return;
    }
    setEmployerError(false);

    setLoading(true);

    await sendLeadToGoogleScript({
      telegram: validation.cleanedValue,
      email: email.trim(),
      source: 'Главный экран (Hero) — Быстрая заявка',
    });

    setLoading(false);
    setSent(true);
  };

  const handleTelegramChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTelegram(val);
    if (tgError) {
      const validation = validateTelegramUsername(val);
      if (validation.isValid) {
        setTgError(null);
      }
    }
  };

  return (
    /* 60% Базовый цвет: чистый глубокий обсидиан #000000 */
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 bg-black border-b border-white/[0.08] overflow-hidden w-full max-w-full">
      {/* Subtle pistachio ambient glow */}
      <div className="absolute top-12 right-0 sm:right-16 w-[260px] sm:w-[460px] h-[260px] sm:h-[420px] bg-[#9DFF00]/[0.09] blur-[100px] sm:blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute -bottom-24 left-1/4 w-[240px] sm:w-[420px] h-[240px] sm:h-[320px] bg-white/[0.03] blur-[90px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Display Copy & Instant Liquid Glass Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full max-w-full"
          >
            <SectionLabel activeCount={1} text="IGAMING · B2B НАЙМ В КОМАНДУ" />

            <h1 className="font-display-kotel text-2xl sm:text-4xl md:text-5xl lg:text-[3.1rem] font-extrabold leading-[1.12] tracking-tight mb-5 uppercase">
              <span className="display-gradient block">Собираем iGaming-</span>
              <span className="display-gradient block">команды, от которых</span>
              <span className="text-[#9DFF00] block mt-1">у конкурентов горит</span>
            </h1>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-5 max-w-xl font-normal">
              Находим байеров, тимлидов и Dev в ваш штат за 5–14 дней. Проверяем реальные трекеры (Keitaro, Binom) и спенды до собеседования.
            </p>

            {/* Clear B2B Employer Notice */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#111114] border border-white/10 text-[11px] sm:text-xs text-white/80 mb-6 max-w-xl">
              <span className="w-2 h-2 rounded-full bg-[#9DFF00] shrink-0" />
              <span>
                <b className="text-white">Только для работодателей:</b> подбираем сотрудников в ваш проект. Резюме соискателей здесь не принимаем.
              </span>
            </div>

            {/* Instant Form inside Liquid Glass Card */}
            <div className="liquid-glass rounded-2xl p-5 sm:p-6 mb-7 max-w-xl w-full">
              {sent ? (
                <LeadConfirmedPanel
                  telegram={telegram}
                  email={email}
                  onReset={() => {
                    setSent(false);
                    setTelegram('');
                    setEmail('');
                    setIsEmployer(false);
                  }}
                />
              ) : (
                <form
                  onSubmit={handleHeroSubmit}
                  className="space-y-3 relative z-10"
                  data-block-name="Главный экран (Hero) — Быстрая заявка"
                >
                  <div className="flex flex-wrap items-center justify-between text-xs font-mono font-semibold text-white/80 gap-2 mb-1">
                    <span>Оставьте контакт — менеджер свяжется с вами:</span>
                    <span className="text-[#9DFF00]">15–30 МИН</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <input
                        type="text"
                        name="telegram"
                        autoComplete="off"
                        inputMode="text"
                        required
                        placeholder="Ваш Telegram (@username)*"
                        value={telegram}
                        onChange={handleTelegramChange}
                        className={`w-full px-3.5 py-3 text-base sm:text-sm rounded-xl bg-[#1C1C21]/90 text-white border ${
                          tgError
                            ? 'border-rose-400 focus:border-rose-400'
                            : 'border-white/10 focus:border-[#9DFF00]'
                        } focus:outline-none placeholder:text-white/40 hover:bg-[#232329]`}
                      />
                      {tgError && (
                        <div className="flex items-center gap-1 text-[11px] text-rose-400 mt-1 font-medium">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{tgError}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        required
                        placeholder="Корпоративный Email*"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-3 text-base sm:text-sm rounded-xl bg-[#1C1C21]/90 text-white border border-white/10 focus:border-[#9DFF00] focus:outline-none placeholder:text-white/40 hover:bg-[#232329]"
                      />
                    </div>
                  </div>

                  {/* B2B Confirmation Checkbox */}
                  <label
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer ${
                      employerError
                        ? 'bg-rose-950/35 border-rose-400/70'
                        : isEmployer
                        ? 'bg-[#9DFF00]/10 border-[#9DFF00]/45'
                        : 'bg-black/45 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isEmployer}
                      onChange={(e) => {
                        setIsEmployer(e.target.checked);
                        if (e.target.checked) setEmployerError(false);
                      }}
                      className="mt-0.5 w-4 h-4 accent-[#9DFF00] rounded shrink-0 cursor-pointer"
                    />
                    <span className="text-[11px] sm:text-xs text-white/85 leading-snug">
                      Я <b className="text-white">работодатель / представитель команды</b>, ищу сотрудника в штат{' '}
                      <span className="text-white/50">(не ищу работу)</span>
                    </span>
                  </label>
                  {employerError && (
                    <div className="flex items-center gap-1.5 text-[11px] text-rose-400 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Подтвердите, что нанимаете сотрудника в команду.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-kotel-green w-full py-3.5 px-5 rounded-xl font-extrabold text-sm uppercase tracking-tight flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                  >
                    <span>{loading ? 'Передаем менеджеру...' : 'Связаться с менеджером'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Candidate self-filter (does not trigger Pixel) */}
                  <div className="pt-0.5 text-center">
                    <button
                      type="button"
                      onClick={() => setShowCandidateNotice((prev) => !prev)}
                      className="text-[11px] text-white/50 hover:text-[#9DFF00] underline decoration-dotted cursor-pointer"
                    >
                      Вы специалист и ищете работу?
                    </button>
                    {showCandidateNotice && (
                      <div className="mt-2 p-2.5 rounded-xl bg-[#141418] border border-white/15 text-left text-[11px] text-white/80 leading-relaxed">
                        <b className="text-[#9DFF00]">Важно:</b> KOTEL HR — агентство для работодателей в iGaming. Через этот сайт мы принимаем заявки только от компаний и овнеров на поиск сотрудников.
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-white/50 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9DFF00] shrink-0" />
                    <span>100% конфиденциально: запрос уходит напрямую менеджеру без публикации.</span>
                  </div>
                </form>
              )}
            </div>

            {/* Clean KPI Row */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 max-w-xl w-full">
              <div>
                <span className="font-display-kotel text-base sm:text-xl font-bold text-[#9DFF00] block">
                  3–5 дней
                </span>
                <span className="text-[10px] sm:text-xs text-white/70 block mt-0.5">Первые кандидаты</span>
              </div>
              <div>
                <span className="font-display-kotel text-base sm:text-xl font-bold text-white block">
                  12 000+
                </span>
                <span className="text-[10px] sm:text-xs text-white/70 block mt-0.5">База в iGaming</span>
              </div>
              <div>
                <span className="font-display-kotel text-base sm:text-xl font-bold text-[#B4F548] block">
                  31 день
                </span>
                <span className="text-[10px] sm:text-xs text-white/70 block mt-0.5">Гарантия замены</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Leather + Liquid Glass Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative w-full py-2"
          >
            <CauldronAnimation />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
