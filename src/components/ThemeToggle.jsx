import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Aktifkan Pastel Light Mode' : 'Aktifkan Twilight Mode'}
      title={isDark ? 'Switch to Pastel Light Mode' : 'Switch to Twilight Mode'}
      className={`group clay-btn font-playful inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold ${
        isDark
          ? 'bg-[#5A446E] text-[#F8E5A5]'
          : 'bg-[#F8E5A5] text-[#3A2E39]'
      } ${className}`}
    >
      <span className="relative w-4 h-4 flex items-center justify-center transition-transform duration-500 group-hover:rotate-12">
        {isDark ? (
          <Sun className="w-4 h-4 text-[#F8E5A5]" />
        ) : (
          <Moon className="w-4 h-4 text-[#5A446E]" />
        )}
      </span>
      <span className="hidden sm:inline tracking-wide">
        {isDark ? 'Pastel' : 'Twilight'}
      </span>
    </button>
  );
}

export default ThemeToggle;
