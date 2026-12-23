import React, { useState, useMemo } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { EditorialFrame } from './EditorialFrame';
import { Reveal } from './Reveal';
import {
  SectionRibbon,
  FlowerDoodle,
  WashiTape,
  SparkleStar,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';
import { PROJECT_CATEGORIES } from '../data/projectData';

const PROJECT_CARD_THEME = [
  { bg: 'bg-[#FFFCF7]', darkBg: 'bg-[#302944]', badge: 'bg-[#F5C6D6]', btn: 'bg-[#F5C6D6]', tape: 'bg-[#F8E5A5]/90', placeholder: 'bg-[#FCE8EF]', tilt: '-rotate-[0.6deg]' },
  { bg: 'bg-[#E1F0FA]', darkBg: 'bg-[#2E3C52]', badge: 'bg-[#F8E5A5]', btn: 'bg-[#F8E5A5]', tape: 'bg-[#F5C6D6]/90', placeholder: 'bg-[#FFFCF7]', tilt: 'rotate-[0.8deg]' },
  { bg: 'bg-[#FCE8EF]', darkBg: 'bg-[#463653]', badge: 'bg-[#BFDDF2]', btn: 'bg-[#BFDDF2]', tape: 'bg-[#C6D8BB]/90', placeholder: 'bg-[#FFF7EB]', tilt: '-rotate-[0.8deg]' },
  { bg: 'bg-[#FDF2CC]', darkBg: 'bg-[#473E2A]', badge: 'bg-[#DCD1F1]', btn: 'bg-[#DCD1F1]', tape: 'bg-[#F5D0B5]/90', placeholder: 'bg-[#EDE7F8]', tilt: 'rotate-[0.6deg]' },
  { bg: 'bg-[#EDE7F8]', darkBg: 'bg-[#3B3252]', badge: 'bg-[#F5D0B5]', btn: 'bg-[#F5D0B5]', tape: 'bg-[#BFDDF2]/90', placeholder: 'bg-[#FCE8D9]', tilt: '-rotate-[0.5deg]' },
];

export function Projects({ projects = [], onProjectSelect }) {
  const { isDark } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const counts = { All: sortedProjects.length };
    sortedProjects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [sortedProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return sortedProjects;
    return sortedProjects.filter((p) => p.category === selectedCategory);
  }, [sortedProjects, selectedCategory]);

  // Balanced asymmetric bento grid: 5 items => (7 + 5) then (4 + 4 + 4) on desktop!
  const getColSpanClass = (idx, total) => {
    if (total === 5) {
      if (idx === 0) return 'md:col-span-7';
      if (idx === 1) return 'md:col-span-5';
      return 'md:col-span-6 lg:col-span-4';
    }
    if (total === 1) return 'md:col-span-12 lg:col-span-8 lg:col-start-3';
    if (total === 2) return 'md:col-span-6';
    return idx % 3 === 0 ? 'md:col-span-7' : 'md:col-span-5';
  };

  return (
    <section
      id="projects"
      className={`relative overflow-hidden py-16 sm:py-24 polkadot-soft transition-colors duration-500 ${
        isDark ? 'bg-[#263229]' : 'bg-[#E4EFE0]'
      }`}
    >
      {/* Botanical & Playful Stickers */}
      <FlowerDoodle
        className="pointer-events-none hidden sm:block absolute top-12 right-8 w-16 h-16 animate-spin-slow opacity-95"
        petalColor="#F8E5A5"
        centerColor="#F5C6D6"
        strokeColor={isDark ? '#263229' : '#FFFCF7'}
      />
      <FlowerDoodle
        className="pointer-events-none hidden lg:block absolute bottom-12 left-6 w-14 h-14 animate-float-slow opacity-90"
        petalColor="#F5C6D6"
        centerColor="#F8E5A5"
        strokeColor={isDark ? '#263229' : '#FFFCF7'}
      />
      <SparkleStar
        className="pointer-events-none absolute top-28 left-[5%] w-9 h-9 animate-twinkle"
        color="#FFFCF7"
        strokeColor="#C6D8BB"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal className="flex flex-col gap-7 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionRibbon
              badge="05 / Curated Showcase"
              title="Selected"
              highlightWord="Works"
              badgeBg="bg-[#F5D0B5] text-[#3A2E39]"
              highlightColor="text-[#3E7037]"
              darkBadgeBg="bg-[#5C4435] text-[#F5D0B5]"
              darkHighlightColor="text-[#C6D8BB]"
            />
            <span
              className={`font-note text-2xl sm:text-3xl font-bold rotate-1 ${
                isDark ? 'text-[#C6D8BB]' : 'text-[#44683E]'
              }`}
            >
              click any card to peek inside! ↗
            </span>
          </div>

          {/* Puffy Clay Filter Pills with Count Bubbles */}
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter kategori project">
            {PROJECT_CATEGORIES.map((cat) => {
              const isCatActive = selectedCategory === cat;
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isCatActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`font-playful inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 ${
                    isCatActive
                      ? isDark
                        ? 'clay-btn bg-[#C6D8BB] text-[#263229] -translate-y-0.5'
                        : 'clay-btn bg-[#3A2E39] text-[#FFF7EB] -translate-y-0.5'
                      : isDark
                        ? 'clay-pill bg-[#303E33] text-[#DCEAD8] hover:bg-[#3B4D3F] hover:-translate-y-0.5'
                        : 'clay-pill bg-[#FFFCF7] text-[#4F424E] hover:bg-[#F8E5A5] hover:-translate-y-0.5'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold ${
                      isCatActive
                        ? isDark
                          ? 'bg-[#263229]/20 text-[#263229]'
                          : 'bg-white/25 text-[#FFF7EB]'
                        : isDark
                          ? 'bg-[#263229] text-[#C6D8BB]'
                          : 'bg-[#E4EFE0] text-[#3E7037]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <Reveal>
            <div
              className={`clay-card rounded-[2.4rem] p-10 text-center max-w-xl mx-auto ${
                isDark ? 'bg-[#303E33] text-[#E4EFE0]' : 'bg-[#FFFCF7] text-[#544653]'
              }`}
            >
              <Sparkles className="w-8 h-8 mx-auto mb-3 text-[#C25C82]" />
              <p className="font-display text-2xl mb-2">
                Belum ada project di kategori “{selectedCategory}”
              </p>
              <p className="text-sm font-semibold opacity-80 mb-5">
                Kamu bisa menambahkan project baru kapan saja di file `src/data/projectData.js`.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="clay-btn font-playful px-6 py-2.5 rounded-full text-sm font-semibold bg-[#F8E5A5] text-[#3A2E39]"
              >
                Tampilkan Semua Project
              </button>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8">
            {filteredProjects.map((project, idx) => {
              const colSpanClass = getColSpanClass(idx, filteredProjects.length);
              const aspectClass =
                filteredProjects.length === 5 && idx === 0
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3]';
              const theme = PROJECT_CARD_THEME[idx % PROJECT_CARD_THEME.length];

              const mediaCount =
                (project.coverImage ? 1 : 0) + (project.gallery?.length || 0);

              return (
                <Reveal
                  key={project.id || idx}
                  delay={Math.min(idx * 70, 350)}
                  className={colSpanClass}
                >
                  <article
                    onClick={() => onProjectSelect && onProjectSelect(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onProjectSelect && onProjectSelect(project);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className={`group relative h-full cursor-pointer clay-card clay-card-hover rounded-[2.4rem] p-5 sm:p-6 flex flex-col justify-between ${theme.tilt} hover:rotate-0 hover:-translate-y-2 active:scale-[0.985] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C6D6] ${
                      isDark ? theme.darkBg : theme.bg
                    }`}
                  >
                    <WashiTape
                      color={theme.tape}
                      rotate={idx % 2 === 0 ? '-rotate-6' : 'rotate-6'}
                      className="!absolute -top-3 left-10 w-20 h-5 z-20"
                    />

                    <div>
                      <div className="rounded-[1.6rem] overflow-hidden mb-5 clay-pill relative">
                        <EditorialFrame
                          src={project.coverImage}
                          alt={project.title}
                          label={project.category}
                          sublabel="Klik untuk membuka detail project & proses"
                          aspectClass={aspectClass}
                          placeholderBg={isDark ? 'bg-[#241F33]/80' : theme.placeholder}
                        />
                        {mediaCount > 0 && (
                          <span className="clay-pill absolute bottom-2.5 right-2.5 font-playful text-[11px] font-semibold px-3 py-1 rounded-full bg-[#FFFCF7] text-[#3A2E39]">
                            {mediaCount} Media
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span
                          className={`clay-pill font-playful text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full ${
                            isDark
                              ? 'bg-[#241F33] text-[#F8E5A5]'
                              : `${theme.badge} text-[#3A2E39]`
                          }`}
                        >
                          {project.category}
                        </span>
                        <span
                          className={`font-note text-xl font-bold ${
                            isDark ? 'text-[#DCD1F1]' : 'text-[#6A5769]'
                          }`}
                        >
                          {project.role}
                        </span>
                      </div>

                      <h3
                        className={`font-display text-xl sm:text-2xl font-semibold mb-2 leading-snug ${
                          isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p
                        className={`text-sm leading-relaxed font-semibold line-clamp-2 ${
                          isDark ? 'text-[#DDD2EA]' : 'text-[#544653]'
                        }`}
                      >
                        {project.description}
                      </p>
                    </div>

                    <div
                      className={`pt-4 mt-5 border-t-2 border-dashed flex items-center justify-between gap-2 ${
                        isDark ? 'border-white/15' : 'border-[#3A2E39]/12'
                      }`}
                    >
                      <span
                        className={`clay-btn font-playful text-xs font-semibold inline-flex items-center gap-1.5 px-4 py-2 rounded-full ${
                          isDark
                            ? 'bg-[#5A446E] text-[#F5EEF8]'
                            : `${theme.btn} text-[#3A2E39]`
                        }`}
                      >
                        <span>Lihat Detail &amp; Proses</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
