import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  SectionRibbon,
  FlowerDoodle,
  SparkleStar,
  PuffyStar,
  WashiTape,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';

const HARD_COLORS = [
  'bg-[#BFDDF2] text-[#2F3E4E] -rotate-2',
  'bg-[#F5C6D6] text-[#3A2E39] rotate-1',
  'bg-[#F8E5A5] text-[#3A2E39] -rotate-1',
  'bg-[#C6D8BB] text-[#2B4326] rotate-2',
  'bg-[#DCD1F1] text-[#3A2E39] -rotate-1',
  'bg-[#FFFCF7] text-[#3A2E39] rotate-1',
  'bg-[#F5D0B5] text-[#3A2E39] -rotate-2',
  'bg-[#BFDDF2] text-[#2F3E4E] rotate-1',
];

const SOFT_COLORS = [
  'bg-[#F5C6D6] text-[#3A2E39] rotate-2',
  'bg-[#F8E5A5] text-[#3A2E39] -rotate-2',
  'bg-[#C6D8BB] text-[#2B4326] rotate-1',
  'bg-[#DCD1F1] text-[#3A2E39] -rotate-1',
  'bg-[#BFDDF2] text-[#2F3E4E] rotate-2',
  'bg-[#F5D0B5] text-[#3A2E39] -rotate-2',
];

export function Skills({ skills = {} }) {
  const { isDark } = useTheme();
  const hardSkills = skills.hard || [];
  const softSkills = skills.soft || [];

  return (
    <section
      id="skills"
      className={`relative overflow-hidden py-16 sm:py-24 polkadot-grid-dots transition-colors duration-500 ${
        isDark ? 'bg-[#362834]' : 'bg-[#FCE8D9]'
      }`}
    >
      {/* Floating Doodles */}
      <PuffyStar
        className="pointer-events-none absolute top-12 left-[6%] w-10 h-10 animate-twinkle"
        color="#F8E5A5"
        strokeColor={isDark ? '#362834' : '#FFFCF7'}
      />
      <FlowerDoodle
        className="pointer-events-none hidden sm:block absolute bottom-10 right-8 w-16 h-16 animate-spin-slow opacity-95"
        petalColor="#DCD1F1"
        centerColor="#F8E5A5"
        strokeColor={isDark ? '#362834' : '#FFFCF7'}
      />
      <SparkleStar
        className="pointer-events-none hidden md:block absolute top-20 right-[12%] w-9 h-9 animate-wiggle-soft"
        color="#BFDDF2"
        strokeColor={isDark ? '#362834' : '#FFFCF7'}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal className="mb-12 text-center max-w-2xl mx-auto">
          <SectionRibbon
            align="center"
            badge="06 / Toolkit & Strengths"
            title="What I Can"
            highlightWord="Do!"
            badgeBg="bg-[#C6D8BB] text-[#2B4326]"
            highlightColor="text-[#C25C82]"
            darkBadgeBg="bg-[#3B4E42] text-[#C6D8BB]"
            darkHighlightColor="text-[#F8E5A5]"
            subtitle="Kombinasi kemampuan praktis bisnis & konten kreatif dengan karakter kerja yang kolaboratif."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Hard Skills Bubble Sticker Board */}
          <Reveal direction="right" className="lg:col-span-7">
            <div
              className={`relative h-full clay-card rounded-[2.6rem] p-7 sm:p-9 ${
                isDark ? 'bg-[#302944]' : 'bg-[#FFFCF7]'
              }`}
            >
              <WashiTape
                color="bg-[#BFDDF2]/90"
                rotate="-rotate-3"
                className="!absolute -top-3 left-10 w-24 h-6"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
                <h3
                  className={`font-display text-2xl sm:text-3xl font-semibold ${
                    isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                  }`}
                >
                  Hard Skills
                </h3>
                <span
                  className={`clay-sticker font-playful inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold px-3.5 py-1 rounded-full rotate-2 ${
                    isDark ? 'bg-[#5A446E] text-[#F8E5A5]' : 'bg-[#F5C6D6] text-[#3A2E39]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Practical &amp; Creative</span>
                </span>
              </div>

              <div className="flex flex-wrap gap-3.5 sm:gap-4">
                {hardSkills.map((skill, idx) => (
                  <div
                    key={skill}
                    className={`group clay-sticker px-4 sm:px-5 py-3 rounded-full inline-flex items-center gap-3 cursor-default transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 hover:-translate-y-1.5 hover:rotate-0 ${
                      isDark
                        ? 'bg-[#3B3252] text-[#F5EEF8]'
                        : HARD_COLORS[idx % HARD_COLORS.length]
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-display text-xs font-bold shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                        isDark ? 'bg-[#5A446E] text-[#F8E5A5]' : 'bg-[#FFFCF7] text-[#3A2E39]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-playful text-sm sm:text-[15px] font-semibold leading-none">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Soft Skills Cloud Sticker Jar */}
          <Reveal direction="left" delay={100} className="lg:col-span-5">
            <div
              className={`relative h-full clay-card rounded-[2.6rem] p-7 sm:p-9 flex flex-col justify-between rotate-[0.6deg] ${
                isDark ? 'bg-[#463653]' : 'bg-[#FFF7EB]'
              }`}
            >
              <WashiTape
                color="bg-[#F8E5A5]/90"
                rotate="rotate-3"
                className="!absolute -top-3 right-10 w-24 h-6"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
                  <h3
                    className={`font-display text-2xl sm:text-3xl font-semibold ${
                      isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                    }`}
                  >
                    Soft Skills
                  </h3>
                  <span
                    className={`clay-sticker font-playful inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold px-3.5 py-1 rounded-full -rotate-2 ${
                      isDark ? 'bg-[#2E4259] text-[#BFDDF2]' : 'bg-[#BFDDF2] text-[#2F3E4E]'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    <span>Interpersonal</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 justify-start">
                  {softSkills.map((soft, idx) => (
                    <span
                      key={soft}
                      className={`clay-sticker font-display px-5 py-3 rounded-3xl text-sm sm:text-base font-semibold cursor-default transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:-translate-y-1.5 hover:rotate-0 ${
                        isDark
                          ? 'bg-[#302944] text-[#F5C6D6]'
                          : SOFT_COLORS[idx % SOFT_COLORS.length]
                      }`}
                    >
                      {soft}
                    </span>
                  ))}
                </div>
              </div>

              {skills.quote && (
                <div
                  className={`mt-8 clay-pill rounded-[1.8rem] p-5 border-2 border-dashed ${
                    isDark
                      ? 'bg-[#302944] border-[#DCD1F1]/30 text-[#F8E5A5]'
                      : 'bg-[#FFFCF7] border-[#F5C6D6] text-[#544653]'
                  }`}
                >
                  <p className="font-note text-2xl font-bold leading-snug">
                    “{skills.quote}”
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Skills;
