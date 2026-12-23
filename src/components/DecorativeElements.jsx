import React from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Kumpulan elemen dekoratif Playful Pastel:
 * - Layered SVG Wave Divider antar section
 * - Flower doodle, sparkle star, fluffy cloud, organik blob, washi tape, & sticker badge
 * Seluruh elemen bersifat aria-hidden agar ramah screen reader & tidak menghalangi interaksi.
 */

const WAVE_PATHS = {
  soft: {
    back: 'M0,48 C180,108 360,6 540,56 C720,106 900,14 1080,58 C1260,102 1380,36 1440,52 L1440,120 L0,120 Z',
    front: 'M0,66 C220,18 420,114 660,62 C900,10 1140,112 1440,54 L1440,120 L0,120 Z',
  },
  bubbly: {
    back: 'M0,62 C120,8 240,108 360,54 C480,0 600,106 720,56 C840,6 960,104 1080,52 C1200,0 1320,96 1440,48 L1440,120 L0,120 Z',
    front: 'M0,78 C160,30 320,112 480,68 C640,24 800,110 960,66 C1120,22 1280,106 1440,64 L1440,120 L0,120 Z',
  },
  tilt: {
    back: 'M0,88 C260,26 520,108 780,44 C1040,-18 1240,78 1440,34 L1440,120 L0,120 Z',
    front: 'M0,98 C300,48 560,114 860,64 C1120,20 1300,88 1440,52 L1440,120 L0,120 Z',
  },
};

export function WaveDivider({
  topColor = '#FFF7EB',
  bottomColor = '#FCE8EF',
  layerColor = 'rgba(255,255,255,0.5)',
  darkTopColor = '#241F33',
  darkBottomColor = '#2D2640',
  darkLayerColor = 'rgba(231,169,192,0.14)',
  variant = 'soft',
  flip = false,
  className = '',
}) {
  const { isDark } = useTheme();
  const paths = WAVE_PATHS[variant] || WAVE_PATHS.soft;
  const bg = isDark ? darkTopColor : topColor;
  const fg = isDark ? darkBottomColor : bottomColor;
  const mid = isDark ? darkLayerColor : layerColor;

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-[0] -my-px select-none pointer-events-none ${className}`}
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full h-14 sm:h-20 md:h-24 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path d={paths.back} fill={mid} />
        <path d={paths.front} fill={fg} />
      </svg>
    </div>
  );
}

export function FlowerDoodle({
  className = 'w-12 h-12',
  petalColor = '#F5C6D6',
  centerColor = '#F8E5A5',
  strokeColor = '#FFFCF7',
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g>
        <circle cx="40" cy="18" r="14" fill={petalColor} stroke={strokeColor} strokeWidth="3" />
        <circle cx="60" cy="31" r="14" fill={petalColor} stroke={strokeColor} strokeWidth="3" />
        <circle cx="53" cy="55" r="14" fill={petalColor} stroke={strokeColor} strokeWidth="3" />
        <circle cx="27" cy="55" r="14" fill={petalColor} stroke={strokeColor} strokeWidth="3" />
        <circle cx="20" cy="31" r="14" fill={petalColor} stroke={strokeColor} strokeWidth="3" />
        <circle cx="40" cy="39" r="11" fill={centerColor} stroke={strokeColor} strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function SparkleStar({
  className = 'w-8 h-8',
  color = '#F8E5A5',
  strokeColor = '#FFFCF7',
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M32 4C34 20 44 30 60 32C44 34 34 44 32 60C30 44 20 34 4 32C20 30 30 20 32 4Z"
        fill={color}
        stroke={strokeColor}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PuffyStar({
  className = 'w-10 h-10',
  color = '#F8E5A5',
  strokeColor = '#FFFCF7',
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M32 6L39.6 21.8L57 24.3L44.5 36.5L47.5 53.8L32 45.6L16.5 53.8L19.5 36.5L7 24.3L24.4 21.8L32 6Z"
        fill={color}
        stroke={strokeColor}
        strokeWidth="4.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FluffyCloud({
  className = 'w-28 h-16',
  color = '#FFFCF7',
  accentColor = '#BFDDF2',
}) {
  return (
    <svg
      viewBox="0 0 140 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_6px_12px_rgba(92,66,94,0.12)] ${className}`}
    >
      <path
        d="M34 66H106C120.36 66 132 54.8 132 41C132 28.4 122.25 18 109.7 16.3C105.6 7.5 96.6 1.5 86 1.5C74.2 1.5 64.2 9.1 60.8 19.7C57.6 17.8 53.8 16.7 49.8 16.7C37.9 16.7 28.2 26.2 27.6 38.1C16.5 39.7 8 49 8 60.2C8 63.4 19.6 66 34 66Z"
        fill={color}
        stroke={accentColor}
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function MiniHeart({
  className = 'w-7 h-7',
  color = '#F5C6D6',
  strokeColor = '#FFFCF7',
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M32 54C32 54 10 40.5 10 23.5C10 15.8 16 10 23.2 10C27.5 10 30.8 12.2 32 15.2C33.2 12.2 36.5 10 40.8 10C48 10 54 15.8 54 23.5C54 40.5 32 54 32 54Z"
        fill={color}
        stroke={strokeColor}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WashiTape({
  color = 'bg-[#F5C6D6]/85',
  className = '',
  rotate = '-rotate-6',
}) {
  return (
    <div
      aria-hidden="true"
      className={`washi-tape pointer-events-none select-none h-6 w-24 rounded-sm ${color} ${rotate} ${className}`}
    />
  );
}

export function SquiggleLine({
  className = 'w-28 h-6',
  color = '#F5C6D6',
}) {
  return (
    <svg
      viewBox="0 0 120 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M4 14C16 4 28 22 40 12C52 2 64 20 76 12C88 4 100 22 116 10"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CurvedArrow({
  className = 'w-14 h-14',
  color = '#544653',
}) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 16C26 12 44 24 46 52"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="5 5"
      />
      <path
        d="M36 44L46 55L55 43"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StickerBadge({
  children,
  className = '',
  bgClass = 'bg-[#F8E5A5] text-[#3A2E39]',
  rotate = '-rotate-3',
}) {
  return (
    <span
      className={`clay-sticker inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-playful text-xs font-semibold tracking-wide select-none transition-transform duration-300 hover:scale-110 hover:rotate-0 ${bgClass} ${rotate} ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionRibbon({
  badge,
  title,
  highlightWord,
  subtitle,
  badgeBg = 'bg-[#F5C6D6] text-[#3A2E39]',
  highlightColor = 'text-[#C8698D]',
  align = 'left',
  darkBadgeBg = 'bg-[#4B3A5E] text-[#F5C6D6]',
  darkHighlightColor = 'text-[#F5C6D6]',
}) {
  const { isDark } = useTheme();
  const isCenter = align === 'center';

  return (
    <div className={isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}>
      {badge && (
        <span
          className={`clay-sticker inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-playful text-xs uppercase tracking-[0.14em] font-semibold mb-4 -rotate-1 ${
            isDark ? darkBadgeBg : badgeBg
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-current opacity-70" />
          {badge}
        </span>
      )}
      <h2
        className={`font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] tracking-tight text-pop-shadow ${
          isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
        }`}
      >
        {title}{' '}
        {highlightWord && (
          <span
            className={`inline-block -rotate-1 ${
              isDark ? darkHighlightColor : highlightColor
            }`}
          >
            {highlightWord}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed font-semibold ${
            isDark ? 'text-[#CFC2DC]' : 'text-[#5A4B59]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
