import React, { useState } from 'react';
import { ArrowUpRight, AlertCircle, ShieldCheck } from 'lucide-react';
import { SectionLabel } from './KotelBrand';
import { LeadConfirmedPanel } from './StatsCard';
import { validateTelegramUsername } from '../utils/telegramValidation';
import { sendLeadToGoogleScript } from '../utils/leadSender';

interface ContactsSectionProps {
  onOpenInstantModal?: (direction?: string, title?: string) => void;
  surface?: 'black' | 'leather';
  activeDots?: number;
}

/**
 * Блок: #contacts (чередуемый фон black / leather + форма Liquid Glass)
 */
export const ContactsSection: React.FC<ContactsSectionProps> = ({
  surface = 'black',
  activeDots = 3,
}) => {
  const [telegram, setTelegram] = useState('');
  const [email, setEmail] = useState('');
  const [isEmployer, setIsEmployer] = useState(false);
  const [employerError, setEmployerError] = useState(false);
  const [tgError, setTgError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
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
      telegram: validation.cleanedValue,
      email: email.trim(),
      source: 'Подвал (Footer) — Быстрая заявка',
    });

    setLoading(false);
    setSubmitted(true);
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
    <section
      id="contacts"
      className={`py-14 md:py-20 ${
        surface === 'leather'
          ? 'leather-surface'
          : 'bg-black border-b border-white/[0.08]'
      } relative overflow-hidden w-full max-w-full`}
    >
      {/* Subtle pistachio ambient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[580px] h-[220px] bg-[#9DFF00]/[0.07] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8">
          <SectionLabel activeCount={activeDots} text="Контакты" />
          <h2 className="font-display-kotel text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase leading-tight">
            <span className="display-gradient">Связаться</span>{' '}
            <span className="text-[#9DFF00]">с менеджером</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-3 max-w-xl mx-auto">
            Оставьте контакты — менеджер напишет в Telegram за 15–30 минут и запустит подбор под вашу команду.
          </p>
        </div>

        <div className="liquid-glass rounded-2xl sm:rounded-3xl p-6 sm:p-8">
          {submitted ? (
            <div className="relative z-10">
              <LeadConfirmedPanel
                telegram={telegram}
                email={email}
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
              onSubmit={handleContactSubmit}
              className="space-y-4 relative z-10"
              data-block-name="Подвал (Footer) — Быстрая заявка"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display-kotel text-lg sm:text-xl font-bold text-white">
                  Быстрая заявка на подбор
                </h3>
                <span className="text-xs font-mono font-bold text-[#9DFF00] px-2.5 py-1 rounded-md bg-[#9DFF00]/10 border border-[#9DFF00]/30">
                  B2B · IGAMING
                </span>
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
                    className={`w-full px-4 py-3.5 text-base sm:text-sm rounded-xl bg-[#1A1A1F] text-white border ${
                      tgError
                        ? 'border-rose-400 focus:border-rose-400'
                        : 'border-white/10 focus:border-[#9DFF00]'
                    } focus:outline-none placeholder:text-white/40 hover:bg-[#222228]`}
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
                    className="w-full px-4 py-3.5 text-base sm:text-sm rounded-xl bg-[#1A1A1F] text-white border border-white/10 focus:border-[#9DFF00] focus:outline-none placeholder:text-white/40 hover:bg-[#222228]"
                  />
                </div>
              </div>

              <label
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer ${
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
                <span className="text-xs text-white/85 leading-snug">
                  Я <b className="text-white">работодатель / нанимаю в команду</b>{' '}
                  <span className="text-white/50">(не ищу работу)</span>
                </span>
              </label>
              {employerError && (
                <div className="flex items-center gap-1.5 text-[11px] text-rose-400 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Подтвердите, что вы работодатель.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-kotel-green w-full py-4 px-6 text-xs sm:text-sm font-extrabold uppercase rounded-xl cursor-pointer flex items-center justify-center gap-2 min-h-[48px]"
              >
                <span>{loading ? 'Отправляем...' : 'Связаться с менеджером · 15–30 мин'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-[11px] text-white/50 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#9DFF00] shrink-0" />
                <span>Данные защищены NDA и не передаются третьим лицам.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
