import React from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { EditorialFrame } from './EditorialFrame';
import { Reveal } from './Reveal';
import {
  SectionRibbon,
  FluffyCloud,
  SparkleStar,
  PuffyStar,
  WashiTape,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';
import { normalizeMediaList } from '../utils/media';

const CARD_PALETTES = [
  { bg: 'bg-[#FFFCF7]', darkBg: 'bg-[#302944]', numBg: 'bg-[#F5C6D6]', tape: 'bg-[#F8E5A5]/85', tilt: '-rotate-1' },
  { bg: 'bg-[#FDF2CC]', darkBg: 'bg-[#3B3252]', numBg: 'bg-[#BFDDF2]', tape: 'bg-[#F5C6D6]/85', tilt: 'rotate-1' },
  { bg: 'bg-[#FCE8EF]', darkBg: 'bg-[#352C4C]', numBg: 'bg-[#C6D8BB]', tape: 'bg-[#DCD1F1]/85', tilt: '-rotate-[0.8deg]' },
  { bg: 'bg-[#EEF5E9]', darkBg: 'bg-[#302944]', numBg: 'bg-[#F5D0B5]', tape: 'bg-[#BFDDF2]/85', tilt: 'rotate-[1.2deg]' },
  { bg: 'bg-[#EDE7F8]', darkBg: 'bg-[#3B3252]', numBg: 'bg-[#F8E5A5]', tape: 'bg-[#C6D8BB]/85', tilt: '-rotate-1' },
  { bg: 'bg-[#FCE8D9]', darkBg: 'bg-[#352C4C]', numBg: 'bg-[#F5C6D6]', tape: 'bg-[#F8E5A5]/85', tilt: 'rotate-[0.8deg]' },
  { bg: 'bg-[#FFFCF7]', darkBg: 'bg-[#302944]', numBg: 'bg-[#DCD1F1]', tape: 'bg-[#F5D0B5]/85', tilt: '-rotate-[0.5deg]' },
];

export function Experience({ experiences = [], onMediaClick }) {
  const { isDark } = useTheme();

  return (
    <section
      id="experience"
      className={`relative overflow-hidden py-16 sm:py-24 polkadot-blue transition-colors duration-500 ${
        isDark ? 'bg-[#26233B]' : 'bg-[#E1F0FA]'
      }`}
    >
      {/* Floating Sky & Pastel Decorations */}
      <FluffyCloud
        className="pointer-events-none hidden md:block absolute top-10 right-[6%] w-32 h-20 opacity-90 animate-float-slow"
        color={isDark ? '#3B3252' : '#FFFCF7'}
        accentColor="#BFDDF2"
      />
      <FluffyCloud
        className="pointer-events-none hidden lg:block absolute bottom-12 left-[3%] w-28 h-16 opacity-80 animate-float-reverse"
        color={isDark ? '#3B3252' : '#FFFCF7'}
        accentColor="#F5C6D6"
      />
      <PuffyStar
        className="pointer-events-none absolute top-28 left-[4%] w-9 h-9 animate-twinkle"
        color="#F8E5A5"
        strokeColor={isDark ? '#26233B' : '#FFFCF7'}
      />
      <SparkleStar
        className="pointer-events-none hidden sm:block absolute bottom-16 right-[8%] w-10 h-10 animate-wiggle-soft"
        color="#F5C6D6"
        strokeColor={isDark ? '#26233B' : '#FFFCF7'}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionRibbon
            badge="02 / Practical Journey"
            title="My"
            highlightWord="Experience"
            badgeBg="bg-[#F5C6D6] text-[#3A2E39]"
            highlightColor="text-[#3C739C]"
            darkBadgeBg="bg-[#5A446E] text-[#F5C6D6]"
            darkHighlightColor="text-[#BFDDF2]"
          />
          <div
            className={`clay-pill rounded-3xl px-5 py-3.5 max-w-md rotate-1 ${
              isDark ? 'bg-[#302944] text-[#DDD2EA]' : 'bg-[#FFFCF7]/92 text-[#544653]'
            }`}
          >
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">
              Pengalaman praktis di bidang operasional e-commerce, live commerce, penulisan
              artikel, serta strategi &amp; penyuntingan konten kreatif.
            </p>
          </div>
        </Reveal>

        {/* Creative Alternating Scrapbook Timeline / Card Journey */}
        <div className="relative">
          {/* Decorative vertical dashed line on mobile & subtle backdrop wave on desktop */}
          <div
            aria-hidden="true"
            className={`md:hidden absolute left-5 top-4 bottom-4 border-l-2 border-dashed ${
              isDark ? 'border-[#BFDDF2]/30' : 'border-[#89B2CE]/55'
            }`}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {experiences.map((exp, index) => {
              const mediaItems = normalizeMediaList(exp.media || [], exp.category || exp.role);
              const primaryMedia = mediaItems[0];
              const palette = CARD_PALETTES[index % CARD_PALETTES.length];
              const isFeaturedLast = index === experiences.length - 1 && experiences.length % 3 === 1;

              return (
                <Reveal
                  key={exp.id || index}
                  delay={Math.min(index * 65, 380)}
                  className={`h-full pl-9 md:pl-0 relative ${
                    isFeaturedLast ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  {/* Mobile timeline node */}
                  <span
                    aria-hidden="true"
                    className={`md:hidden clay-pill absolute left-2 top-8 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-display font-bold ${palette.numBg} text-[#3A2E39]`}
                  >
                    {index + 1}
                  </span>

                  <article
                    className={`group relative h-full clay-card clay-card-hover rounded-[2.2rem] p-6 sm:p-7 flex flex-col justify-between ${palette.tilt} hover:rotate-0 hover:-translate-y-2 ${
                      isDark ? palette.darkBg : palette.bg
                    } ${isFeaturedLast ? 'lg:flex-row lg:items-center lg:gap-8' : ''}`}
                  >
                    {/* Washi Tape Accent */}
                    <WashiTape
                      color={palette.tape}
                      rotate={index % 2 === 0 ? '-rotate-6' : 'rotate-6'}
                      className="!absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5"
                    />

                    <div className={isFeaturedLast ? 'lg:flex-1' : ''}>
                      {/* Number Bubble & Period Badge */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`clay-sticker w-12 h-12 rounded-2xl flex items-center justify-center font-display text-xl font-bold -rotate-6 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${palette.numBg} text-[#3A2E39]`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`clay-pill font-playful text-[11px] px-3.5 py-1.5 rounded-full font-semibold ${
                            isDark
                              ? 'bg-[#241F33] text-[#CFC2DC]'
                              : 'bg-[#FFFCF7] text-[#5A4B59]'
                          }`}
                        >
                          {exp.period}
                        </span>
                      </div>

                      {/* Optional Documentation Preview */}
                      {primaryMedia && (
                        <button
                          type="button"
                          onClick={() => onMediaClick && onMediaClick(mediaItems, 0)}
                          className="w-full mb-4 rounded-2xl overflow-hidden clay-pill focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C6D6]"
                        >
                          <EditorialFrame
                            src={primaryMedia.src}
                            mediaType={primaryMedia.type}
                            alt={primaryMedia.title || exp.role}
                            aspectClass="aspect-[16/10]"
                          />
                        </button>
                      )}

                      {exp.category && (
                        <span
                          className={`inline-flex items-center gap-1 font-playful text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full mb-2.5 ${
                            isDark
                              ? 'bg-[#46365E] text-[#F8E5A5]'
                              : 'bg-[#BFDDF2]/75 text-[#2E485C]'
                          }`}
                        >
                          <Sparkles className="w-3 h-3" />
                          {exp.category}
                        </span>
                      )}

                      <h3
                        className={`font-display text-xl sm:text-2xl font-semibold mb-1.5 leading-snug ${
                          isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                        }`}
                      >
                        {exp.role}
                      </h3>
                      <p
                        className={`text-xs font-playful font-semibold mb-3 ${
                          isDark ? 'text-[#F5C6D6]' : 'text-[#4B799E]'
                        }`}
                      >
                        {exp.company}
                      </p>

                      <p
                        className={`text-sm leading-relaxed font-semibold ${
                          isDark ? 'text-[#DDD2EA]' : 'text-[#544653]'
                        }`}
                      >
                        {exp.description}
                      </p>
                    </div>

                    {/* Highlights & Documentation Link */}
                    <div
                      className={`pt-4 mt-5 border-t-2 border-dashed space-y-3 ${
                        isDark ? 'border-[#F5EEF8]/15' : 'border-[#3A2E39]/12'
                      } ${isFeaturedLast ? 'lg:mt-0 lg:pt-0 lg:border-t-0 lg:border-l-2 lg:pl-8 lg:min-w-[260px]' : ''}`}
                    >
                      {exp.highlights && exp.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {exp.highlights.map((tag) => (
                            <span
                              key={tag}
                              className={`clay-pill font-playful text-[11px] font-semibold px-3 py-1 rounded-full ${
                                isDark
                                  ? 'bg-[#241F33] text-[#E7DDF1]'
                                  : 'bg-[#FFFCF7] text-[#4F424E]'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {mediaItems.length > 0 && (
                        <button
                          type="button"
                          onClick={() => onMediaClick && onMediaClick(mediaItems, 0)}
                          className="clay-btn font-playful text-xs font-semibold inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8E5A5] text-[#3A2E39]"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Lihat Dokumentasi ({mediaItems.length})</span>
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
