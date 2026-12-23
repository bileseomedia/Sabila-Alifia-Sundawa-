import React from 'react';
import { Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function Toast({ toast, message, type = 'info' }) {
  const { isDark } = useTheme();
  const actualMessage = typeof toast === 'string' ? toast : toast?.message || message;
  if (!actualMessage) return null;

  const actualType = toast?.type || type;
  const Icon =
    actualType === 'success' ? CheckCircle : actualType === 'error' ? AlertCircle : Sparkles;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-20 right-4 sm:right-6 z-[90] clay-sticker px-5 py-3.5 rounded-3xl flex items-center gap-3 animate-scale-in max-w-sm ${
        isDark
          ? 'bg-[#3B3252] text-[#F5EEF8]'
          : 'bg-[#FFFCF7] text-[#3A2E39]'
      }`}
    >
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          actualType === 'error'
            ? 'bg-[#F5C6D6] text-[#9A3A5A]'
            : actualType === 'success'
              ? 'bg-[#C6D8BB] text-[#2F4E29]'
              : 'bg-[#F8E5A5] text-[#6B5416]'
        }`}
      >
        <Icon className="w-4 h-4" />
      </span>
      <span className="font-playful text-sm font-semibold">{actualMessage}</span>
    </div>
  );
}

export default Toast;
