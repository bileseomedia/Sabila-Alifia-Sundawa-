import React, { useState } from 'react';
import { MediaGallery } from './MediaGallery';
import { Reveal } from './Reveal';
import {
  SectionRibbon,
  SparkleStar,
  PuffyStar,
  WashiTape,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';
import { VERTICAL_CATEGORIES } from '../data/showcaseData';

const TAB_COLORS = [
  { active: 'bg-[#F5C6D6]', idle: 'bg-[#FCE8EF]', dot: 'bg-[#C8698D]' },
  { active: 'bg-[#BFDDF2]', idle: 'bg-[#E1F0FA]', dot: 'bg-[#4B799E]' },
  { active: 'bg-[#F8E5A5]', idle: 'bg-[#FDF2CC]', dot: 'bg-[#B38B27]' },
  { active: 'bg-[#C6D8BB]', idle: 'bg-[#E4EFE0]', dot: 'bg-[#4D7744]' },
  { active: 'bg-[#F5D0B5]', idle: 'bg-[#FCE8D9]', dot: 'bg-[#B26E48]' },
];

export function VerticalShowcase({ verticalShowcase = {}, onMediaClick }) {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState(VERTICAL_CATEGORIES[0]);
  const [animKey, setAnimKey] = useState(0);

  const currentContent = verticalShowcase[activeTab] || {
    caption: '',
    placeholderTitles: ['Visual 01', 'Visual 02'],
    items: [],
  };

  const handleTabChange = (cat) => {
    if (cat === activeTab) return;
    setActiveTab(cat);
    setAnimKey((prev) => prev + 1);
  };

  const activeIdx = VERTICAL_CATEGORIES.indexOf(activeTab);
  const activeTabColor = TAB_COLORS[(activeIdx >= 0 ? activeIdx : 0) % TAB_COLORS.length];

  const emptySlots = (currentContent.placeholderTitles || ['Visual 01', 'Visual 02']).map(
    (title, idx) => ({
      label: title,
      sublabel: idx === 0 ? `Kategori: ${activeTab}` : 'Mendukung foto & video dokumentasi',
    })
  );

  return (
    <section
      id="showcase"
      className={`relative overflow-hidden py-16 sm:py-24 polkadot-grid-dots transition-colors duration-500 ${
        isDark ? 'bg-[#29223B]' : 'bg-[#EDE7F8]'
      }`}
    >
      <SparkleStar
        className="pointer-events-none absolute top-14 right-8 w-10 h-10 animate-twinkle"
        color="#F8E5A5"
        strokeColor={isDark ? '#29223B' : '#FFFCF7'}
      />
      <PuffyStar
        className="pointer-events-none hidden sm:block absolute bottom-14 left-6 w-10 h-10 animate-wiggle-soft"
        color="#F5C6D6"
        strokeColor={isDark ? '#29223B' : '#FFFCF7'}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionRibbon
            badge="04 / Interactive Archive"
            title="Visual"
            highlightWord="Scrapbook"
            badgeBg="bg-[#F8E5A5] text-[#3A2E39]"
            highlightColor="text-[#6F53A6]"
            darkBadgeBg="bg-[#594B2B] text-[#F8E5A5]"
            darkHighlightColor="text-[#DCD1F1]"
          />
          <p
            className={`clay-pill rounded-3xl px-5 py-3 text-xs sm:text-sm max-w-md leading-relaxed font-semibold -rotate-1 ${
              isDark ? 'bg-[#3B3252] text-[#DDD2EA]' : 'bg-[#FFFCF7]/92 text-[#544653]'
            }`}
          >
            Klik setiap tab warna-warni di samping untuk membuka kurasi foto &amp; video dari
            perjalanan dan ruang kreatifku!
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div
            className={`relative clay-card rounded-[2.6rem] p-5 sm:p-8 lg:p-10 transition-colors duration-500 ${
              isDark ? 'bg-[#302944]' : 'bg-[#FFFCF7]'
            }`}
          >
            <WashiTape
              color="bg-[#F5C6D6]/85"
              rotate="-rotate-3"
              className="!absolute -top-3 left-10 w-24 h-6"
            />
            <WashiTape
              color="bg-[#C6D8BB]/85"
              rotate="rotate-3"
              className="!absolute -top-3 right-12 w-24 h-6"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Vertical Colorful Binder Spine Tabs */}
              <div
                role="tablist"
                aria-label="Kategori Visual Archive"
                className="lg:col-span-5 flex flex-row items-stretch justify-between gap-2.5 sm:gap-3 overflow-x-auto py-3 px-1.5"
              >
                {VERTICAL_CATEGORIES.map((cat, idx) => {
                  const isSelected = activeTab === cat;
                  const tc = TAB_COLORS[idx % TAB_COLORS.length];
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleTabChange(cat)}
                      className={`group relative flex-1 min-w-[60px] sm:min-w-[74px] h-[250px] sm:h-[360px] lg:h-[420px] rounded-[1.8rem] flex flex-col items-center justify-between py-5 px-2 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                        isSelected
                          ? `clay-sticker -translate-y-2 scale-[1.03] ${
                              isDark ? 'bg-[#5A446E] text-[#F5EEF8]' : `${tc.active} text-[#3A2E39]`
                            }`
                          : `clay-pill hover:-translate-y-1 ${
                              isDark
                                ? 'bg-[#3B3252] text-[#CFC2DC] hover:bg-[#493D66]'
                                : `${tc.idle} text-[#5A4B59] hover:brightness-95`
                            }`
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-bold shadow-sm ${
                          isDark
                            ? isSelected
                              ? 'bg-[#F8E5A5] text-[#3A2E39]'
                              : 'bg-[#29223B] text-[#CFC2DC]'
                            : 'bg-[#FFFCF7] text-[#3A2E39]'
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <span className="vertical-writing rotate-180 font-display text-xs sm:text-[13px] tracking-[0.14em] font-semibold uppercase">
                        {cat}
                      </span>

                      <span
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          isSelected
                            ? `${isDark ? 'bg-[#F8E5A5]' : tc.dot} scale-125 ring-4 ring-white/70`
                            : 'bg-white/80'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Content Stage */}
              <div
                key={animKey}
                className="lg:col-span-7 flex flex-col justify-center animate-mask-reveal"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className={`clay-sticker font-playful text-xs uppercase tracking-[0.14em] font-semibold px-4 py-1.5 rounded-full -rotate-1 ${
                      isDark
                        ? 'bg-[#5A446E] text-[#F8E5A5]'
                        : `${activeTabColor.active} text-[#3A2E39]`
                    }`}
                  >
                    {activeTab}
                  </span>
                  {currentContent.items && currentContent.items.length > 0 && (
                    <span
                      className={`clay-pill font-playful text-xs font-semibold px-3.5 py-1 rounded-full ${
                        isDark ? 'bg-[#3B3252] text-[#F5EEF8]' : 'bg-[#FFF7EB] text-[#544653]'
                      }`}
                    >
                      {currentContent.items.length} Dokumentasi
                    </span>
                  )}
                </div>

                <p
                  className={`font-display text-xl sm:text-2xl leading-snug mb-6 ${
                    isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                  }`}
                >
                  {currentContent.caption}
                </p>

                <MediaGallery
                  items={currentContent.items}
                  onMediaClick={onMediaClick}
                  columns={2}
                  aspectClass="aspect-[4/3]"
                  fallbackCategory={activeTab}
                  emptySlots={emptySlots}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default VerticalShowcase;
