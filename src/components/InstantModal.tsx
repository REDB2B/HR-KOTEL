import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';
import { validateTelegramUsername } from '../utils/telegramValidation';
import { sendLeadToGoogleScript } from '../utils/leadSender';
import { LeadConfirmedPanel } from './StatsCard';

interface InstantModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetTitle?: string;
  presetDirection?: string;
}

/**
 * Плавное всплывающее окно в стиле Liquid Glass + Framer Motion
 * Кривая [0.16, 1, 0.3, 1] — быстрый отзывчивый старт, мягкое затяжное затухание
 */
export const InstantModal: React.FC<InstantModalProps> = ({
  isOpen,
  onClose,
  presetTitle,
  presetDirection,
}) => {
  const [telegram, setTelegram] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [comment, setComment] = useState('');
  const [isEmployer, setIsEmployer] = useState(false);
  const [employerError, setEmployerError] = useState(false);
  const [showCandidateNotice, setShowCandidateNotice] = useState(false);
  const [tgError, setTgError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const isQuestionMode =
    presetTitle?.toLowerCase().includes('вопрос') ||
    presetDirection?.toLowerCase().includes('вопрос');

  useEffect(() => {
    setRole(presetDirection || '');
    if (presetTitle && !presetTitle.toLowerCase().includes('заявка')) {
      setComment(presetTitle);
    } else {
      setComment('');
    }
    setTgError(null);
    setEmployerError(false);
    setShowCandidateNotice(false);
  }, [presetDirection, presetTitle, isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleResetAndClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateTelegramUsername(telegram);
    if (!validation.isValid) {
      setTgError(validation.error || 'Укажите юзернейм через @');
      return;
    }
    setTgError(null);

    if (!email.trim()) return;

    if (!isQuestionMode && !isEmployer) {
      setEmployerError(true);
      return;
    }
    setEmployerError(false);

    let modalSource = 'Модалка (Быстрая заявка)';
    if (isQuestionMode) {
      modalSource = '❓ Модалка: Задать вопрос (FAQ)';
    } else if (presetDirection) {
      modalSource = `🎯 Модалка: ${presetDirection}`;
    } else if (presetTitle) {
      modalSource = `📊 Модалка: ${presetTitle}`;
    }

    setLoading(true);

    await sendLeadToGoogleScript({
      telegram: validation.cleanedValue,
      email: email.trim(),
      role: role.trim() || presetDirection || 'Запрос на подбор',
      comment: comment.trim() || presetTitle || '',
      mode: isQuestionMode ? 'question' : 'hiring_request',
      source: modalSource,
    });

    setLoading(false);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setTelegram('');
    setEmail('');
    setRole('');
    setComment('');
    setIsEmployer(false);
    setEmployerError(false);
    setShowCandidateNotice(false);
    setTgError(null);
    onClose();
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'linear' }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
          onClick={handleResetAndClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass relative w-full max-w-lg rounded-2xl sm:rounded-3xl p-5 sm:p-8 my-auto text-white max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button with subtle kotel rotation on hover */}
            <button
              type="button"
              onClick={handleResetAndClose}
              className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 text-white/75 hover:text-[#9DFF00] hover:border-[#9DFF00]/50 hover:rotate-90 transition-all duration-300 cursor-pointer flex items-center justify-center z-30"
              aria-label="Закрыть модальное окно"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="relative z-10 py-2">
                <LeadConfirmedPanel
                  telegram={telegram}
                  email={email}
                  heading={isQuestionMode ? 'Вопрос отправлен менеджеру' : 'Заявка принята в работу'}
                />
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="btn-kotel-green w-full mt-5 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm uppercase cursor-pointer"
                >
                  Вернуться на сайт
                </button>
              </div>
            ) : (
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#9DFF00]/10 border border-[#9DFF00]/30 text-[#9DFF00] text-[10px] sm:text-[11px] font-mono font-bold uppercase mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9DFF00]" />
                  <span>{isQuestionMode ? 'ВОПРОС ПО НАЙМУ · B2B' : 'ЗАЯВКА РАБОТОДАТЕЛЯ · B2B'}</span>
                </div>

                <h2 className="font-display-kotel text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-2 pr-10 leading-snug">
                  {isQuestionMode ? 'Задать вопрос менеджеру' : 'Подобрать специалиста в команду'}
                </h2>

                <p className="text-xs sm:text-sm text-white/60 mb-5 leading-relaxed">
                  {isQuestionMode
                    ? 'Оставьте контакты — ответим по срокам, проверке статов и условиям договора.'
                    : 'Оставьте Telegram и почту — менеджер свяжется за 15–30 минут и начнет подбор.'}
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-3.5"
                  data-block-name={
                    isQuestionMode
                      ? 'Модалка: Задать вопрос (FAQ)'
                      : presetDirection
                      ? `Модалка: ${presetDirection}`
                      : 'Модальное окно заявки'
                  }
                >
                  <div>
                    <label className="block text-[11px] font-mono font-semibold text-white/70 uppercase mb-1.5">
                      Telegram для связи (@username)*
                    </label>
                    <input
                      type="text"
                      name="telegram"
                      autoComplete="off"
                      inputMode="text"
                      required
                      placeholder="@username"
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
                    <label className="block text-[11px] font-mono font-semibold text-white/70 uppercase mb-1.5">
                      Корпоративный Email*
                    </label>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      placeholder="partner@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#1A1A1F] text-white border border-white/10 focus:border-[#9DFF00] focus:outline-none text-base sm:text-sm placeholder:text-white/40 hover:bg-[#222228]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono font-semibold text-white/55 uppercase mb-1.5">
                      Кого нужно найти в команду (необязательно)
                    </label>
                    <input
                      type="text"
                      name="direction"
                      placeholder="Например: нужен Senior FB Buyer в гемблинг"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1A1A1F] text-white border border-white/10 focus:border-[#9DFF00] focus:outline-none text-base sm:text-xs placeholder:text-white/35"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono font-semibold text-white/55 uppercase mb-1.5">
                      Детали или вопрос
                    </label>
                    <textarea
                      rows={2}
                      placeholder="ГЕО, источник трафика, бюджет или вопрос по условиям..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1A1A1F] text-white border border-white/10 focus:border-[#9DFF00] focus:outline-none text-base sm:text-xs placeholder:text-white/35 resize-none"
                    />
                  </div>

                  {!isQuestionMode && (
                    <div>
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
                          Я <b className="text-white">работодатель / нанимаю в команду</b>{' '}
                          <span className="text-white/50">(не ищу работу)</span>
                        </span>
                      </label>
                      {employerError && (
                        <div className="flex items-center gap-1.5 text-[11px] text-rose-400 mt-1.5 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>Подтвердите, что нанимаете сотрудника в команду.</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-kotel-green w-full py-3.5 px-4 rounded-xl font-extrabold text-sm uppercase tracking-tight flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                    >
                      <span>
                        {loading
                          ? 'Отправляем...'
                          : isQuestionMode
                          ? 'Отправить вопрос'
                          : 'Связаться с менеджером'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {!isQuestionMode && (
                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => setShowCandidateNotice((prev) => !prev)}
                        className="text-[11px] text-white/45 hover:text-[#9DFF00] underline decoration-dotted cursor-pointer"
                      >
                        Ищете работу как кандидат?
                      </button>
                      {showCandidateNotice && (
                        <div className="mt-2 p-2.5 rounded-xl bg-[#141418] border border-white/15 text-left text-[11px] text-white/80 leading-relaxed">
                          <b className="text-[#9DFF00]">Только для работодателей:</b> через этот сайт мы принимаем заказы от компаний и овнеров на поиск сотрудников.
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-[11px] text-white/45 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9DFF00] shrink-0" />
                    <span>100% конфиденциально: данные идут напрямую менеджеру.</span>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
