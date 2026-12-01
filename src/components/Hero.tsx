/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CauldronAnimation } from './CauldronAnimation';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { validateTelegramUsername } from '../utils/telegramValidation';
import { sendLeadToGoogleScript } from '../utils/leadSender';
import { LOGO_IMAGE_SRC } from '../assets/logoBase64';

interface HeroProps {
  onOpenInstantModal: (direction?: string, title?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInstantModal }) => {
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

    // Validate telegram format strictly with @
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

    // Моментальная отправка лида в Google Apps Script + резерв в localStorage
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
    <section className="relative pt-6 pb-14 md:pt-14 md:pb-24 overflow-hidden border-b border-[#8B5CF6]/20 bg-[#0B0813] w-full max-w-full">
      {/* Ambient background glows with safe mobile bounds */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] sm:w-[550px] h-[280px] sm:h-[400px] bg-[#8B5CF6]/15 blur-[80px] sm:blur-[140px] pointer-events-none rounded-full max-w-full" />
      <div className="absolute top-10 right-0 sm:right-10 w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] bg-[#97D700]/10 blur-[70px] sm:blur-[120px] pointer-events-none rounded-full max-w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Tagline with official logo mark */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-[#1A142E] border border-[#8B5CF6]/40 text-[#F7CED7] text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider mb-5 sm:mb-6 shadow-sm max-w-full">
          <img
            src={LOGO_IMAGE_SRC}
            alt="Logo"
            className="w-4 h-4 rounded-md object-cover shrink-0"
          />
          <span className="truncate">B2B-РЕКРУТИНГ ДЛЯ IGAMING-КОМАНД, ПП И ПРОДУКТОВ</span>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column (7 cols): Copy & Instant Form */}
          <div className="lg:col-span-7 w-full max-w-full">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.18] sm:leading-[1.12] tracking-tight mb-4 sm:mb-6 [text-wrap:balance]">
              Найдем и проверим байеров, тимлидов и Dev{' '}
              <span className="text-[#97D700] underline decoration-[#8B5CF6]/60 decoration-wavy decoration-2">
                в вашу iGaming-команду за 5 дней
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-[#E5E0F5]/90 leading-relaxed mb-4 sm:mb-5 max-w-2xl font-normal">
              Услуга найма персонала в вертикали iGaming (Gambling &amp; Betting) для арбитражных команд, партнерок и прямых казино-продуктов. Проверяем реальные статы, спенды и FTD через Keitaro и Binom до первого собеседования.
            </p>

            {/* Clear B2B Employer Filter Notice */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1A142E]/90 border border-[#F7CED7]/30 text-[11px] sm:text-xs text-[#F7CED7] mb-5 sm:mb-6 max-w-xl">
              <span className="w-2 h-2 rounded-full bg-[#97D700] shrink-0" />
              <span>
                <b className="text-white">Только для работодателей в iGaming:</b> закрываем вакансии в вашем бизнесе. Соискателям работу не ищем.
              </span>
            </div>

            {/* Instant Fast Form */}
            <div className="p-4 sm:p-6 rounded-2xl bg-[#141022] border border-[#8B5CF6]/30 shadow-2xl mb-6 sm:mb-8 max-w-xl w-full">
              {sent ? (
                <div className="py-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#1A142E] border border-[#97D700] text-[#97D700] mx-auto flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">Запрос на подбор принят!</h4>
                  <p className="text-xs text-[#E5E0F5] leading-relaxed">
                    Мы скоро свяжемся с вами в Telegram <b className="text-[#97D700]">{telegram}</b> или по почте <b className="text-[#F7CED7]">{email}</b> для брифинга по вашему будущему сотруднику.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleHeroSubmit} className="space-y-3" data-block-name="Главный экран (Hero) — Быстрая заявка">
                  <div className="flex flex-wrap items-center justify-between text-xs font-mono font-bold text-[#F7CED7] gap-1 mb-1">
                    <span>Заказать подбор сотрудников в команду:</span>
                    <span className="text-[#97D700]">ОТВЕТИМ ЗА 15–30 МИНУТ</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      {/* text-base prevents iOS Safari from zooming and causing viewport wobble */}
                      <input
                        type="text"
                        name="telegram"
                        autoComplete="off"
                        inputMode="text"
                        required
                        placeholder="Ваш Telegram (@username)*"
                        value={telegram}
                        onChange={handleTelegramChange}
                        className={`w-full px-3.5 py-3 text-base sm:text-sm rounded-xl bg-[#0B0813] text-white border ${
                          tgError ? 'border-rose-400 focus:border-rose-400' : 'border-[#8B5CF6]/30 focus:border-[#97D700]'
                        } focus:ring-1 focus:outline-none placeholder:text-[#A39AB8]/60`}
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
                        className="w-full px-3.5 py-3 text-base sm:text-sm rounded-xl bg-[#0B0813] text-white border border-[#8B5CF6]/30 focus:border-[#97D700] focus:ring-1 focus:ring-[#97D700] focus:outline-none placeholder:text-[#A39AB8]/60"
                      />
                    </div>
                  </div>

                  {/* Mandatory B2B confirmation checkbox (pure UI filter, does not alter lead payload) */}
                  <label
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                      employerError
                        ? 'bg-rose-950/30 border-rose-400/70'
                        : isEmployer
                        ? 'bg-[#1A142E]/80 border-[#97D700]/50'
                        : 'bg-[#0B0813]/80 border-[#8B5CF6]/25 hover:border-[#8B5CF6]/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isEmployer}
                      onChange={(e) => {
                        setIsEmployer(e.target.checked);
                        if (e.target.checked) setEmployerError(false);
                      }}
                      className="mt-0.5 w-4 h-4 accent-[#97D700] rounded shrink-0 cursor-pointer"
                    />
                    <span className="text-[11px] sm:text-xs text-[#E5E0F5] leading-snug">
                      Я <b className="text-white">работодатель / представитель команды</b> и ищу сотрудников в штат <span className="text-[#A39AB8]">(не ищу работу)</span>
                    </span>
                  </label>
                  {employerError && (
                    <div className="flex items-center gap-1 text-[11px] text-rose-400 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Подтвердите, что вы нанимаете сотрудников (мы не трудоустраиваем соискателей).</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#97D700] hover:bg-[#85be00] text-[#0B0813] font-black text-sm transition-all shadow-lg shadow-[#97D700]/25 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] min-h-[46px]"
                  >
                    <Sparkles className="w-4 h-4 text-[#0B0813]" />
                    <span>{loading ? 'Отправляем...' : 'Найти сотрудников в штат · 15–30 мин'}</span>
                    <ArrowRight className="w-4 h-4 text-[#0B0813]" />
                  </button>

                  {/* Candidate self-filter link (no Pixel Lead, no form submission) */}
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowCandidateNotice((prev) => !prev)}
                      className="text-[11px] text-[#A39AB8] hover:text-[#F7CED7] underline decoration-dotted cursor-pointer transition-colors"
                    >
                      Вы специалист и ищете работу / команду? Нажмите сюда
                    </button>
                    {showCandidateNotice && (
                      <div className="mt-2 p-2.5 rounded-xl bg-[#1A142E] border border-amber-400/40 text-left text-[11px] text-[#E5E0F5] leading-relaxed">
                        <b className="text-amber-300">Обратите внимание:</b> KOTEL HR — это B2B-агентство для владельцев команд и компаний. Мы <b>не принимаем резюме</b> и не подбираем вакансии через этот сайт. Пожалуйста, не отправляйте форму, если ищете работу.
                      </div>
                    )}
                  </div>

                  {/* 100% Confidentiality Guarantee Notice */}
                  <div className="p-2.5 rounded-xl bg-[#0B0813] border border-[#8B5CF6]/20 mt-2">
                    <div className="flex items-start gap-2 text-[11px] text-[#A39AB8] leading-tight">
                      <ShieldCheck className="w-4 h-4 text-[#97D700] shrink-0 mt-0.5" />
                      <span>
                        <b className="text-white">100% конфиденциально:</b> ваша заявка на подбор персонала идет напрямую руководству агентства и не публикуется в открытом доступе.
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-[#8B5CF6]/20 max-w-xl w-full">
              <div>
                <span className="text-base sm:text-2xl font-black font-mono text-[#97D700] block">
                  3–5 дней
                </span>
                <span className="text-[10px] sm:text-xs text-[#E5E0F5] font-medium block leading-tight">Первые кандидаты</span>
                <span className="text-[9px] sm:text-[10px] text-[#A39AB8] block mt-0.5">Скрининг статов</span>
              </div>

              <div>
                <span className="text-base sm:text-2xl font-black font-mono text-white block">
                  12 000+
                </span>
                <span className="text-[10px] sm:text-xs text-[#E5E0F5] font-medium block leading-tight">База профи</span>
                <span className="text-[9px] sm:text-[10px] text-[#A39AB8] block mt-0.5">iGaming и tech</span>
              </div>

              <div>
                <span className="text-base sm:text-2xl font-black font-mono text-[#F7CED7] block">
                  31 день
                </span>
                <span className="text-[10px] sm:text-xs text-[#E5E0F5] font-medium block leading-tight">Гарантия замены</span>
                <span className="text-[9px] sm:text-[10px] text-[#A39AB8] block mt-0.5">По договору</span>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Witch & Cauldron Graphic */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative w-full overflow-hidden py-2">
            <CauldronAnimation />
          </div>
        </div>
      </div>
    </section>
  );
};
