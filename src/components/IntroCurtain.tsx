import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KotelCauldronMark } from './KotelBrand';

/**
 * Быстрая шторка загрузки в стиле kotel-agency.online:
 * - Быстрое ускорение в начале (0 -> 80%), плавная затяжная доводка в конце
 * - pointer-events-none: сайт реагирует мгновенно на любой клик/скролл с 0-й секунды
 */
export const IntroCurtain: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 620);

    const dismissNow = () => setVisible(false);
    window.addEventListener('pointerdown', dismissNow, { once: true, passive: true });
    window.addEventListener('keydown', dismissNow, { once: true, passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', dismissNow);
      window.removeEventListener('keydown', dismissNow);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.98 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.35, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="drop-shadow-[0_0_28px_rgba(157,255,0,0.5)]"
          >
            <KotelCauldronMark className="w-16 h-16 sm:w-20 sm:h-20" />
          </motion.div>

          {/* Полоса загрузки: резкий старт и плавная затянутая доводка */}
          <div className="w-44 h-[2px] bg-white/15 rounded-full overflow-hidden mt-7">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="w-full h-full bg-[#9DFF00] shadow-[0_0_12px_#9DFF00]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
