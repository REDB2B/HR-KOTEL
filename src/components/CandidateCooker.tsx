import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { SectionLabel } from './KotelBrand';
import { LeadConfirmedPanel } from './StatsCard';
import { validateTelegramUsername } from '../utils/telegramValidation';
import { sendLeadToGoogleScript } from '../utils/leadSender';

interface CandidateCookerProps {
  onSuccessSubmit: (tg: string, email: string) => void;
}

/**
 * Блок 4: Быстрый бриф в Котел (30% Текстура кожи + форма в Liquid Glass, контрастирует с #000000 Directions)
 */
export const CandidateCooker: React.FC<CandidateCookerProps> = ({ onSuccessSubmit }) => {
  const [selectedRole, setSelectedRole] = useState('Solo Media Buyer iGaming (FB/Google/ASO)');
  const [verticalType, setVerticalType] = useState('iGaming: Gambling & Online Casino');
  const [urgency, setUrgency] = useState('Срочно: первые кандидаты за 3–5 дней');
  const [telegram, setTelegram] = useState('');
  const [email, setEmail] = useState('');
  const [isEmployer, setIsEmployer] = useState(false);
  const [employerError, setEmployerError] = useState(false);
  const [tgError, setTgError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateTelegramUsername(telegram);
    if (!validation.isValid) {
      setTgError(validation.error || 'Укажите юзернейм через @');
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
      role: selectedRole,
      vertical: verticalType,
      urgency,
      telegram: validation.cleanedValue,
      email: email.trim(),
      source: 'Интерактивный Конфигуратор (Котел)',
    });

    setLoading(false);
    setSubmitted(true);
    onSuccessSubmit(validation.cleanedValue, email);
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
    <section id="candidate-cooker" className="leather-surface py-16 md:py-24 relative w-full max-w-full">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <SectionLabel activeCount={4} text="Быстрый бриф · B2B" />
          <h2 className="font-display-kotel text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight">
            <span className="display-gradient">Кого нужно нанять</span>{' '}
            <span className="text-[#9DFF00]">в вашу команду</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/65 mt-3 leading-relaxed max-w-xl mx-auto">
            Отметьте параметры кандидата — менеджер подключится за 15 минут с подходящими профилями из базы.
          </p>
        </div>

        {/* Liquid Glass Configurator Card */}
        <div className="liquid-glass rounded-2xl sm:rounded-3xl p-5 sm:p-9 w-full">
          {submitted ? (
            <div className="relative z-10">
              <LeadConfirmedPanel
                telegram={telegram}
                email={email}
                heading="Бриф передан менеджеру"
                resetLabel="Собрать еще одного специалиста"
                onReset={() => {
                  setSubmitted(false);
                  setTelegram('');
                  setEmail('');
                  setIsEmployer(false);
                }}
              />
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 relative z-10"
              data-block-name="Интерактивный Конфигуратор (Котел)"
            >
              {/* Step 1 */}
              <div>
                <label className="block text-xs font-mono font-bold text-white/75 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#9DFF00]" />
                  <span>1. Кого вы нанимаете в штат?</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {[
                    'Solo Media Buyer iGaming (FB/Google/ASO)',
                    'Team Lead iGaming-команды',
                    'Сборка готовой iGaming-команды под ключ',
                    'iOS / Android Webview & PWA Dev',
                    'Affiliate / BizDev (iGaming / CPA)',
                    'C-Level в iGaming (CMO, COO, CBDO)',
                  ].map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`p-3 text-xs font-semibold rounded-xl text-left border cursor-pointer min-h-[44px] flex items-center ${
                        selectedRole === role
                          ? 'bg-[#9DFF00]/15 text-[#9DFF00] border-[#9DFF00] shadow-[0_0_20px_-8px_rgba(157,255,0,0.45)]'
                          : 'bg-[#121216]/85 text-white/80 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <label className="block text-xs font-mono font-bold text-white/75 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#9DFF00]" />
                  <span>2. Направление внутри iGaming</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    'iGaming: Gambling & Online Casino',
                    'iGaming: Betting, Sport & Esports',
                    'iGaming: Tier-1 / LatAm & сложная модерация',
                  ].map((vert) => (
                    <button
                      key={vert}
                      type="button"
                      onClick={() => setVerticalType(vert)}
                      className={`p-3 text-xs font-semibold rounded-xl text-left border cursor-pointer min-h-[44px] flex items-center ${
                        verticalType === vert
                          ? 'bg-[#9DFF00]/15 text-[#9DFF00] border-[#9DFF00] shadow-[0_0_20px_-8px_rgba(157,255,0,0.45)]'
                          : 'bg-[#121216]/85 text-white/80 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {vert}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <label className="block text-xs font-mono font-bold text-white/75 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#9DFF00]" />
                  <span>3. Сроки выхода сотрудника</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'Срочно: первые кандидаты за 3–5 дней',
                    'Плановый найм: закрыть в течение 1–2 недель',
                  ].map((urg) => (
                    <button
                      key={urg}
                      type="button"
                      onClick={() => setUrgency(urg)}
                      className={`p-3 text-xs font-semibold rounded-xl text-left border cursor-pointer min-h-[44px] flex items-center ${
                        urgency === urg
                          ? 'bg-[#9DFF00]/15 text-[#9DFF00] border-[#9DFF00] shadow-[0_0_20px_-8px_rgba(157,255,0,0.45)]'
                          : 'bg-[#121216]/85 text-white/80 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {urg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Summary Bar */}
              <div className="p-3.5 rounded-xl bg-black/60 border border-[#9DFF00]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono">
                <div className="text-white/90 font-semibold leading-relaxed break-words">
                  РЕЦЕПТ: <span className="text-[#9DFF00]">{selectedRole}</span> ·{' '}
                  <span className="text-white">{verticalType}</span> ·{' '}
                  <span className="text-white/65">{urgency}</span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#9DFF00]/15 text-[#9DFF00] text-[11px] font-bold shrink-0">
                  Готово
                </span>
              </div>

              {/* Contact Fields */}
              <div className="p-4 sm:p-5 rounded-2xl bg-black/55 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between text-xs font-mono font-bold text-white/75 gap-1">
                  <span>Куда менеджеру прислать кандидатов:</span>
                  <span className="text-[#9DFF00]">15–30 МИН</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                      className={`w-full px-4 py-3 rounded-xl bg-[#1A1A1F] text-white border ${
                        tgError
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-white/10 focus:border-[#9DFF00]'
                      } focus:outline-none text-base sm:text-sm placeholder:text-white/40 hover:bg-[#222228]`}
                    />
                    {tgError && (
                      <div className="flex items-center gap-1.5 text-[11px] text-rose-400 mt-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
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
                      className="w-full px-4 py-3 rounded-xl bg-[#1A1A1F] text-white border border-white/10 focus:border-[#9DFF00] focus:outline-none text-base sm:text-sm placeholder:text-white/40 hover:bg-[#222228]"
                    />
                  </div>
                </div>

                <label
                  className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer ${
                    employerError
                      ? 'bg-rose-950/35 border-rose-400/70'
                      : isEmployer
                      ? 'bg-[#9DFF00]/10 border-[#9DFF00]/45'
                      : 'bg-[#121216] border-white/10 hover:border-white/25'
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
                  <span className="text-xs text-white/85 leading-snug">
                    Подтверждаю, что <b className="text-white">нанимаю сотрудника в свою команду</b>{' '}
                    <span className="text-white/50">(не ищу работу)</span>
                  </span>
                </label>
                {employerError && (
                  <div className="flex items-center gap-1.5 text-[11px] text-rose-400 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Отметьте подтверждение: сервис только для работодателей.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-kotel-green w-full py-4 px-6 rounded-xl font-extrabold text-sm uppercase tracking-tight flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                >
                  <span>{loading ? 'Передаем менеджеру...' : 'Подобрать кандидатов в штат'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 text-[11px] text-white/50 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9DFF00] shrink-0" />
                  <span>100% конфиденциально: данные уходят напрямую менеджеру.</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
