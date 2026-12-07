import React, { useState } from 'react';
import { LOGO_IMAGE_SRC } from '../assets/logoBase64';

/**
 * Центральный визуальный акцент в цветах kotel-agency.online:
 * Обсидиан (#000 / #141417) + Pistachio-Lime (#9DFF00 / #C2FF60) + Liquid Glass бейджи
 */
export const CauldronAnimation: React.FC = () => {
  const [stirringFast, setStirringFast] = useState(false);

  const toggleStirring = () => {
    setStirringFast((prev) => !prev);
  };

  return (
    <div
      className="relative w-full max-w-[300px] sm:max-w-[380px] md:max-w-[420px] mx-auto aspect-square flex items-center justify-center select-none cursor-pointer group transition-transform duration-300 active:scale-[0.98]"
      onClick={toggleStirring}
      role="button"
      tabIndex={0}
      aria-label="Интерактивный котел KOTEL HR: нажмите, чтобы переключить режим"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleStirring();
        }
      }}
    >
      {/* Pistachio radial glow */}
      <div
        className="absolute inset-0 rounded-full blur-[55px] sm:blur-[75px] pointer-events-none transition-opacity duration-500"
        style={{
          opacity: stirringFast ? 0.95 : 0.55,
          background: stirringFast
            ? 'radial-gradient(circle, rgba(157,255,0,0.42) 0%, rgba(104,168,0,0.22) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(157,255,0,0.22) 0%, rgba(255,255,255,0.06) 45%, transparent 72%)',
        }}
      />

      {/* Floating Liquid Glass Pills (Kotel Agency tag style) */}
      <div className="absolute top-2 left-1 sm:left-3 z-30 animate-float-slow pointer-events-none">
        <div
          className={`px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] font-bold transition-all duration-300 flex items-center gap-1.5 ${
            stirringFast
              ? 'bg-[#9DFF00] text-black border border-white/50 shadow-[0_0_24px_rgba(157,255,0,0.75)] scale-105'
              : 'liquid-glass text-[#9DFF00]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              stirringFast ? 'bg-black animate-ping' : 'bg-[#9DFF00] animate-pulse'
            }`}
          />
          <span className="tracking-tight whitespace-nowrap">
            {stirringFast ? 'TURBO · ROI 120%+' : '+ ROI 120%+'}
          </span>
        </div>
      </div>

      <div className="absolute top-10 sm:top-12 right-1 sm:right-2 z-20 animate-float-delayed pointer-events-none">
        <div
          className={`px-3 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-bold transition-all duration-300 ${
            stirringFast
              ? 'bg-[#AEFF2C] text-black border border-white/40 shadow-[0_0_16px_rgba(174,255,44,0.6)] scale-105'
              : 'liquid-glass text-white'
          }`}
        >
          <span className="whitespace-nowrap">+ iGaming FB Buyer</span>
        </div>
      </div>

      <div
        className="absolute bottom-8 sm:bottom-10 left-1 sm:left-2 z-20 animate-float-slow pointer-events-none"
        style={{ animationDelay: '2.2s' }}
      >
        <div
          className={`px-3 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-bold transition-all duration-300 ${
            stirringFast
              ? 'bg-white text-black shadow-lg scale-105'
              : 'liquid-glass text-white/90'
          }`}
        >
          <span className="whitespace-nowrap">+ Команда под ключ</span>
        </div>
      </div>

      <div
        className="absolute bottom-14 sm:bottom-16 right-1 sm:right-0 z-20 animate-float-delayed pointer-events-none"
        style={{ animationDelay: '1s' }}
      >
        <div
          className={`px-3 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-bold transition-all duration-300 ${
            stirringFast
              ? 'bg-[#9DFF00] text-black shadow-lg scale-105'
              : 'liquid-glass text-[#B4F548]'
          }`}
        >
          <span className="whitespace-nowrap">+ Webview / PWA Dev</span>
        </div>
      </div>

      {/* Main SVG Cauldron in Obsidian & Pistachio-Lime */}
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="potionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C2FF60" />
            <stop offset="50%" stopColor="#9DFF00" />
            <stop offset="100%" stopColor="#3B5E00" />
          </linearGradient>

          <linearGradient id="cauldronGrad" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#26262B" />
            <stop offset="45%" stopColor="#141417" />
            <stop offset="100%" stopColor="#070709" />
          </linearGradient>

          <clipPath id="logoRoundClip">
            <rect x="178" y="252" width="44" height="44" rx="10" />
          </clipPath>
        </defs>

        {/* Rising Steam */}
        <g>
          <path
            d="M175 190 Q150 140 180 110 Q210 80 190 50"
            stroke="#9DFF00"
            strokeWidth={stirringFast ? '13' : '9'}
            strokeLinecap="round"
            fill="none"
            opacity="0.22"
            className="animate-steam-1"
          />
          <path
            d="M175 190 Q150 140 180 110 Q210 80 190 50"
            stroke="#9DFF00"
            strokeWidth={stirringFast ? '6' : '4'}
            strokeLinecap="round"
            fill="none"
            className="animate-steam-1 opacity-85"
          />

          <path
            d="M205 185 Q230 140 210 100 Q190 70 215 40"
            stroke="#C2FF60"
            strokeWidth={stirringFast ? '10' : '7'}
            strokeLinecap="round"
            fill="none"
            opacity="0.2"
            className="animate-steam-2"
          />
          <path
            d="M205 185 Q230 140 210 100 Q190 70 215 40"
            stroke="#FFFFFF"
            strokeWidth={stirringFast ? '4.5' : '3'}
            strokeLinecap="round"
            fill="none"
            className="animate-steam-2 opacity-60"
          />

          <path
            d="M190 190 Q170 150 200 120 Q225 90 200 65"
            stroke="#9DFF00"
            strokeWidth={stirringFast ? '8' : '5'}
            strokeLinecap="round"
            fill="none"
            opacity="0.22"
            className="animate-steam-3"
          />
        </g>

        {/* Stirring Wand / Ladle */}
        <g
          id="ladle"
          className="animate-stir"
          style={{ animationDuration: stirringFast ? '1.3s' : '3.8s' }}
        >
          <line x1="258" y1="92" x2="195" y2="215" stroke="#52525B" strokeWidth="6" strokeLinecap="round" />
          <line x1="260" y1="89" x2="274" y2="62" stroke="#9DFF00" strokeWidth="5" strokeLinecap="round" />
          <circle cx="192" cy="220" r="14" fill="#9DFF00" opacity="0.9" />
          <circle cx="192" cy="220" r="9" fill="#141417" />
        </g>

        {/* Cauldron Body */}
        <g id="cauldron-body" className="animate-potion-pulse">
          <ellipse cx="200" cy="215" rx="88" ry="24" fill="#0A0A0C" stroke="#27272A" strokeWidth="3" />
          <ellipse cx="200" cy="217" rx="80" ry="20" fill="url(#potionGrad)" />

          <path d="M140 217 Q170 224 200 217 T260 217" stroke="#E4FF9E" strokeWidth="3" opacity="0.85" />
          <path d="M155 220 Q190 227 220 220 T245 220" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.55" />

          {/* Bubbles */}
          <circle
            cx="165"
            cy="214"
            r={stirringFast ? '9' : '7'}
            fill="#9DFF00"
            className="animate-bubble-1"
            style={{ animationDuration: stirringFast ? '1.1s' : '2.4s' }}
          />
          <circle
            cx="215"
            cy="212"
            r={stirringFast ? '11' : '9'}
            fill="#C2FF60"
            className="animate-bubble-2"
            style={{ animationDuration: stirringFast ? '1.3s' : '2.8s' }}
          />
          <circle
            cx="190"
            cy="218"
            r={stirringFast ? '7' : '5'}
            fill="#FFFFFF"
            className="animate-bubble-3"
            style={{ animationDuration: stirringFast ? '1.5s' : '3.2s' }}
          />
          <circle
            cx="235"
            cy="215"
            r="6"
            fill="#9DFF00"
            className="animate-bubble-1"
            style={{ animationDelay: '0.6s', animationDuration: stirringFast ? '1.2s' : '2.4s' }}
          />

          <path
            d="M112 215 C108 280 140 335 200 335 C260 335 292 280 288 215 Z"
            fill="url(#cauldronGrad)"
            stroke="#2E2E34"
            strokeWidth="3.5"
          />

          <ellipse cx="200" cy="215" rx="88" ry="12" fill="none" stroke="#3F3F46" strokeWidth="4.5" />

          <path d="M112 235 C95 235 95 260 112 260" stroke="#3F3F46" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M288 235 C305 235 305 260 288 260" stroke="#3F3F46" strokeWidth="5" strokeLinecap="round" fill="none" />

          <path d="M140 325 L125 358 L142 356 Z" fill="#09090B" stroke="#27272A" strokeWidth="2" />
          <path d="M260 325 L275 358 L258 356 Z" fill="#09090B" stroke="#27272A" strokeWidth="2" />
          <path d="M200 335 L200 365 L210 362 Z" fill="#050507" />

          <g id="cauldron-official-logo">
            <rect
              x="176"
              y="250"
              width="48"
              height="48"
              rx="12"
              fill="#0D0D10"
              stroke="#9DFF00"
              strokeWidth={stirringFast ? '2.5' : '1.5'}
              className="transition-all duration-300"
            />
            <image
              href={LOGO_IMAGE_SRC}
              x="178"
              y="252"
              width="44"
              height="44"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#logoRoundClip)"
            />
          </g>
        </g>

        <circle cx="150" cy="170" r={stirringFast ? '3' : '2'} fill="#9DFF00" className="animate-bubble-2" />
        <circle cx="250" cy="160" r={stirringFast ? '3.5' : '2.5'} fill="#FFFFFF" className="animate-bubble-3" />
        <circle cx="210" cy="130" r={stirringFast ? '3' : '2'} fill="#C2FF60" className="animate-bubble-1" />
      </svg>

      {/* Interactive state pill */}
      <div className="absolute -bottom-2 sm:-bottom-3 text-center w-full z-30 px-2 flex justify-center">
        <div
          className={`text-[10px] sm:text-[11px] font-mono px-3.5 py-1.5 rounded-full transition-all duration-300 inline-flex items-center gap-2 max-w-full truncate ${
            stirringFast
              ? 'bg-[#9DFF00] text-black font-bold shadow-[0_0_24px_rgba(157,255,0,0.45)]'
              : 'liquid-glass text-white/80 hover:border-[#9DFF00]/50'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              stirringFast ? 'bg-black animate-ping' : 'bg-[#9DFF00]'
            }`}
          />
          <span className="truncate">
            {stirringFast ? 'Турбо-поиск активен · 3–5 дней' : 'Нажмите на котел для ускорения'}
          </span>
        </div>
      </div>
    </div>
  );
};
