import React, { useState, useEffect } from 'react';
import {
  Compass,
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

const RADIAL_ITEMS = [
  { id: 'home', label: 'Home', icon: Sparkles, color: 'bg-[#F5C6D6]' },
  { id: 'about', label: 'About', icon: User, color: 'bg-[#F8E5A5]' },
  { id: 'experience', label: 'Experience', icon: Briefcase, color: 'bg-[#BFDDF2]' },
  { id: 'organization', label: 'Organization', icon: Award, color: 'bg-[#DCD1F1]' },
  { id: 'projects', label: 'Projects', icon: FolderHeart, color: 'bg-[#C6D8BB]' },
  { id: 'skills', label: 'Skills', icon: Layers, color: 'bg-[#F5D0B5]' },
  { id: 'contact', label: 'Contact', icon: Mail, color: 'bg-[#FFFCF7]' },
];

export function RadialSidebar({ activeSection, onNavigate }) {
  const { isDark } = useTheme();
  const [radialOpen, setRadialOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setRadialOpen(false);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleItemClick = (id) => {
    setRadialOpen(false);
    onNavigate(id);
  };

  // Zero-overlap curved radial fan coordinates (right-aligned, guaranteed inside desktop & 390px mobile viewports)
  const fanDesktop = [
    { x: -4, y: -312 },   // Home
    { x: -58, y: -264 },  // About
    { x: -102, y: -216 }, // Experience
    { x: -132, y: -168 }, // Organization
    { x: -150, y: -120 }, // Projects
    { x: -150, y: -72 },  // Skills
    { x: -92, y: -14 },   // Contact
  ];

  const fanMobile = [
    { x: -2, y: -302 },   // Home
    { x: -42, y: -254 },  // About
    { x: -74, y: -206 },  // Experience
    { x: -96, y: -158 },  // Organization
    { x: -106, y: -110 }, // Projects
    { x: -104, y: -62 },  // Skills
    { x: -80, y: -10 },   // Contact
  ];

  const positions = isMobile ? fanMobile : fanDesktop;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50">
      {/* Backdrop */}
      {radialOpen && (
        <div
          aria-hidden="true"
          onClick={() => setRadialOpen(false)}
          className="fixed inset-0 bg-[#3A2E39]/25 backdrop-blur-[3px] -z-10 animate-fade-in"
        />
      )}

      <div className="relative flex items-center justify-center">
        {/* Orbiting Macaron Pastel Pill Buttons */}
        {RADIAL_ITEMS.map((item, idx) => {
          const pos = positions[idx] || { x: 0, y: -(idx + 1) * 48 };
          const x = radialOpen ? pos.x : 0;
          const y = radialOpen ? pos.y : 0;
          const isActive = activeSection === item.id;
          const IconComp = item.icon;

          const pillStyle = isDark
            ? isActive
              ? 'bg-[#F5C6D6] text-[#3A2E39] font-bold clay-sticker'
              : 'bg-[#3B3252] text-[#F5EEF8] hover:bg-[#524572] clay-pill'
            : isActive
              ? 'bg-[#3A2E39] text-[#FFF7EB] font-bold clay-sticker'
              : `${item.color} text-[#3A2E39] hover:brightness-95 clay-sticker`;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item.id)}
              tabIndex={radialOpen ? 0 : -1}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${radialOpen ? 1 : 0.3})`,
                opacity: radialOpen ? 1 : 0,
                pointerEvents: radialOpen ? 'auto' : 'none',
                transitionDelay: radialOpen ? `${idx * 35}ms` : '0ms',
              }}
              className={`font-playful absolute right-0 bottom-0 flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-95 ${pillStyle}`}
            >
              <IconComp className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Decorative Dotted Orbit Ring */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-2 bottom-2 w-[272px] h-[272px] sm:w-[356px] sm:h-[356px] rounded-full border-2 border-dashed transition-all duration-500 ${
            radialOpen ? 'opacity-65 scale-100' : 'opacity-0 scale-50'
          } ${isDark ? 'border-[#DCD1F1]/55' : 'border-[#F5C6D6]'}`}
          style={{ transformOrigin: 'bottom right' }}
        />

        {/* Central Puffy Clay Compass Trigger */}
        <button
          type="button"
          onClick={() => setRadialOpen((prev) => !prev)}
          aria-label={radialOpen ? 'Tutup radial navigation' : 'Buka radial navigation'}
          aria-expanded={radialOpen}
          className={`group clay-btn relative z-10 w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] p-3 rounded-full flex flex-col items-center justify-center ${
            isDark
              ? 'bg-[#635182] text-[#F8E5A5]'
              : 'bg-[#F5C6D6] text-[#3A2E39]'
          }`}
        >
          {radialOpen ? (
            <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
          ) : (
            <>
              <Compass className="w-5 h-5 sm:w-6 sm:h-6 mb-0.5 transition-transform duration-500 group-hover:rotate-45" />
              <span className="font-display text-[9px] uppercase tracking-wider font-semibold">
                Menu
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default RadialSidebar;
