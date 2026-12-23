import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Sparkles,
  User,
  Briefcase,
  Award,
  FolderHeart,
  Layers,
  Mail,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Sparkles, activeBg: 'bg-[#F5C6D6]' },
  { id: 'about', label: 'About', icon: User, activeBg: 'bg-[#F8E5A5]' },
  { id: 'experience', label: 'Experience', icon: Briefcase, activeBg: 'bg-[#BFDDF2]' },
  { id: 'organization', label: 'Organization', icon: Award, activeBg: 'bg-[#DCD1F1]' },
  { id: 'projects', label: 'Projects', icon: FolderHeart, activeBg: 'bg-[#C6D8BB]' },
  { id: 'skills', label: 'Skills', icon: Layers, activeBg: 'bg-[#F5D0B5]' },
  { id: 'contact', label: 'Contact', icon: Mail, activeBg: 'bg-[#F5C6D6]' },
];

export function Navbar({ activeSection, scrollProgress = 0, onNavigate }) {
  const { isDark } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md transition-colors duration-500 border-b-2 ${
        isDark
          ? 'bg-[#241F33]/88 border-[#3B3252]'
          : 'bg-[#FFFCF7]/90 border-[#F5C6D6]/55'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-3">
        {/* Playful Puffy Brand Monogram */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C6D6] rounded-full pr-2"
        >
          <div
            className={`clay-sticker w-11 h-11 rounded-2xl flex items-center justify-center font-display text-xl font-bold -rotate-3 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 group-active:scale-95 ${
              isDark
                ? 'bg-[#5A446E] text-[#F5C6D6]'
                : 'bg-[#F5C6D6] text-[#3A2E39]'
            }`}
          >
            S!
          </div>
          <div>
            <span
              className={`block font-display text-base sm:text-lg font-semibold leading-none tracking-tight ${
                isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
              }`}
            >
              Sabila Alifia
            </span>
            <span
              className={`block font-playful text-[10px] uppercase tracking-[0.18em] font-semibold mt-1 ${
                isDark ? 'text-[#CFC2DC]' : 'text-[#8C6D83]'
              }`}
            >
              Creative Portfolio ✿
            </span>
          </div>
        </button>

        {/* Desktop Pill Navigation */}
        <nav
          className={`hidden lg:flex items-center gap-1.5 p-1.5 rounded-full clay-pill ${
            isDark ? 'bg-[#302944]/85' : 'bg-[#FFF7EB]/90'
          }`}
          aria-label="Navigasi Utama"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`font-playful px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-300 active:scale-95 ${
                  isActive
                    ? isDark
                      ? 'bg-[#635182] text-[#FFF7EB] clay-pill -translate-y-0.5'
                      : `${item.activeBg} text-[#3A2E39] clay-pill -translate-y-0.5`
                    : isDark
                      ? 'text-[#CFC2DC] hover:text-[#FFF7EB] hover:bg-[#3B3252]'
                      : 'text-[#6A5769] hover:text-[#3A2E39] hover:bg-[#FFFCF7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden clay-btn p-2.5 rounded-2xl ${
              isDark
                ? 'bg-[#3B3252] text-[#F5EEF8]'
                : 'bg-[#BFDDF2] text-[#3A2E39]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Rainbow Pastel Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className={`h-[4px] w-full overflow-hidden ${isDark ? 'bg-[#302944]' : 'bg-[#FFF7EB]'}`}
      >
        <div
          className="h-full transition-[width] duration-150 ease-out rounded-r-full"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #F5C6D6, #F8E5A5, #C6D8BB, #BFDDF2, #DCD1F1)',
          }}
        />
      </div>

      {/* Mobile Dropdown Navigation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileMenuOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Navigasi Mobile"
          className={`px-4 py-4 border-t-2 ${
            isDark
              ? 'bg-[#302944] border-[#3B3252]'
              : 'bg-[#FFF7EB] border-[#F5C6D6]/55'
          }`}
        >
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`font-playful flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-semibold text-left transition-all duration-200 active:scale-95 ${
                    isActive
                      ? isDark
                        ? 'clay-pill bg-[#635182] text-[#FFF7EB]'
                        : `clay-pill ${item.activeBg} text-[#3A2E39]`
                      : isDark
                        ? 'bg-[#3B3252]/70 text-[#CFC2DC] hover:bg-[#493D66]'
                        : 'bg-[#FFFCF7] border-2 border-white text-[#544653] hover:bg-[#FCE8EF]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
