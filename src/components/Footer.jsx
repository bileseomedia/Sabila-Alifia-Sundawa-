import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function Footer({ onBackToTop }) {
  const { isDark } = useTheme();

  return (
    <footer
      className={`py-8 border-t-2 border-dashed transition-colors duration-500 ${
        isDark
          ? 'bg-[#241F33] border-[#3B3252] text-[#CFC2DC]'
          : 'bg-[#E1F0FA] border-[#FFFCF7] text-[#544653]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 sm:pr-28 pb-16 sm:pb-0 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5 text-center sm:text-left">
          <span
            className={`font-display text-sm sm:text-base font-semibold ${
              isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
            }`}
          >
            Sabila Alifia Sundawa
          </span>
          <span className="opacity-50">•</span>
          <span className="font-playful font-semibold">
            S1 Manajemen, Pradita University
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-playful font-semibold">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 fill-[#F5C6D6] text-[#C25C82]" />
            <span>© {new Date().getFullYear()}</span>
          </span>
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Kembali ke atas"
            className="clay-btn font-playful inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8E5A5] text-[#3A2E39] text-xs font-semibold"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
