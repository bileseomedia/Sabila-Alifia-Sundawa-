import React from 'react';
import { GraduationCap, Lightbulb, Users, MessageCircleHeart } from 'lucide-react';
import { EditorialFrame } from './EditorialFrame';
import { Reveal } from './Reveal';
import {
  SectionRibbon,
  FlowerDoodle,
  SparkleStar,
  WashiTape,
  CurvedArrow,
  FluffyCloud,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';

const PILLAR_STYLES = [
  { bg: 'bg-[#F8E5A5]', darkBg: 'bg-[#4E432A]', icon: Lightbulb, tilt: '-rotate-1' },
  { bg: 'bg-[#BFDDF2]', darkBg: 'bg-[#2E4259]', icon: Users, tilt: 'rotate-1' },
  { bg: 'bg-[#C6D8BB]', darkBg: 'bg-[#354A37]', icon: MessageCircleHeart, tilt: '-rotate-1' },
];

export function About({ about, fallbackImage }) {
  const { isDark } = useTheme();
  const pillars = about?.pillars || [];
  const interests = about?.interests || [];

  return (
    <section
      id="about"
      className={`relative overflow-hidden py-16 sm:py-24 polkadot-pink transition-colors duration-500 ${
        isDark ? 'bg-[#2D2640]' : 'bg-[#FCE8EF]'
      }`}
    >
      {/* Decorative Organic Accents */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 right-[10%] w-48 h-48 rounded-full opacity-55 animate-float-slow ${
          isDark ? 'bg-[#4F3B63]' : 'bg-[#F8E5A5]/65'
        }`}
      />
      <FlowerDoodle
        className="pointer-events-none hidden sm:block absolute bottom-10 right-6 w-16 h-16 animate-spin-slow opacity-90"
        petalColor="#BFDDF2"
        centerColor="#F8E5A5"
        strokeColor={isDark ? '#2D2640' : '#FFFCF7'}
      />
      <SparkleStar
        className="pointer-events-none absolute top-14 left-6 w-9 h-9 animate-twinkle"
        color="#FFFCF7"
        strokeColor="#F5C6D6"
      />
      <FluffyCloud
        className="pointer-events-none hidden xl:block absolute top-16 right-10 w-24 h-14 opacity-80 animate-float-reverse"
        color={isDark ? '#3B3252' : '#FFFCF7'}
        accentColor="#F5C6D6"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Scrapbook Polaroid Visual Frame */}
          <Reveal direction="right" className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative max-w-md mx-auto lg:max-w-none pt-3">
              {/* Background rotated card mat */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 rounded-[2.5rem] rotate-3 translate-x-2 translate-y-2 ${
                  isDark ? 'bg-[#493A61]' : 'bg-[#DCD1F1]'
                }`}
              />

              {/* Washi tape top */}
              <WashiTape
                color="bg-[#BFDDF2]/90"
                rotate="-rotate-3"
                className="!absolute -top-2 left-1/2 -translate-x-1/2 z-20 w-28 h-7"
              />

              <div
                className={`relative z-10 clay-card p-4 pb-6 rounded-[2.4rem] -rotate-2 transition-transform duration-500 hover:rotate-0 hover:-translate-y-1.5 ${
                  isDark ? 'bg-[#3B3252]' : 'bg-[#FFFCF7]'
                }`}
              >
                <EditorialFrame
                  src={about?.aboutImage || fallbackImage}
                  alt="Tentang Sabila Alifia Sundawa"
                  label="Personal Portrait"
                  sublabel="Business • E-Commerce • Digital Marketing"
                  aspectClass="aspect-square"
                  className="rounded-[1.7rem]"
                  placeholderBg={isDark ? 'bg-[#302944]' : 'bg-[#E1F0FA]'}
                />
                <p
                  className={`font-note text-2xl font-bold text-center mt-3 ${
                    isDark ? 'text-[#F8E5A5]' : 'text-[#5A4658]'
                  }`}
                >
                  Nice to meet you! ♡
                </p>
              </div>

              {/* Cute Sticker Education Stamp */}
              <div
                className={`clay-sticker mt-5 sm:mt-0 sm:absolute sm:-bottom-7 sm:-right-6 z-20 p-5 rounded-[2rem] max-w-xs rotate-2 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#4E432A] text-[#FFF7EB]'
                    : 'bg-[#F8E5A5] text-[#3A2E39]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-7 h-7 rounded-full bg-[#FFFCF7] text-[#3A2E39] flex items-center justify-center shadow-sm">
                    <GraduationCap className="w-4 h-4" />
                  </span>
                  <span className="font-playful text-[11px] uppercase tracking-[0.14em] font-semibold">
                    Education
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug">
                  {about?.education?.university}
                </h3>
                <p className="text-sm font-bold mt-0.5">
                  {about?.education?.major}
                </p>
                <span
                  className={`inline-block mt-2 px-3 py-0.5 rounded-full text-xs font-playful font-semibold ${
                    isDark ? 'bg-[#3B3252] text-[#F8E5A5]' : 'bg-[#FFFCF7]/90 text-[#544653]'
                  }`}
                >
                  {about?.education?.period}
                </span>
              </div>

              {/* Handwritten arrow pointing to story */}
              <CurvedArrow
                className="hidden lg:block absolute -top-8 -right-10 w-16 h-16 -rotate-45 opacity-75"
                color={isDark ? '#F8E5A5' : '#A66984'}
              />
            </div>
          </Reveal>

          {/* Right Personal Narrative */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 lg:pl-8">
            <Reveal delay={40}>
              <SectionRibbon
                badge="01 / Get To Know Me"
                title="A Little"
                highlightWord="About Me"
                badgeBg="bg-[#F8E5A5] text-[#3A2E39]"
                highlightColor="text-[#C25C82]"
                darkBadgeBg="bg-[#594B2B] text-[#F8E5A5]"
                darkHighlightColor="text-[#F5C6D6]"
              />
            </Reveal>

            <Reveal delay={120}>
              <div
                className={`clay-card rounded-[2rem] p-6 sm:p-7 relative rotate-[0.4deg] ${
                  isDark ? 'bg-[#3B3252]' : 'bg-[#FFFCF7]'
                }`}
              >
                <WashiTape
                  color="bg-[#C6D8BB]/90"
                  rotate="rotate-3"
                  className="!absolute -top-3 right-8 w-20 h-5"
                />
                <p
                  className={`text-base sm:text-[17px] leading-relaxed font-semibold ${
                    isDark ? 'text-[#E7DDF1]' : 'text-[#544653]'
                  }`}
                >
                  {about?.description}
                </p>
              </div>
            </Reveal>

            {/* Areas of Interest Bouncy Sticker Tags */}
            {interests.length > 0 && (
              <Reveal delay={180}>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span
                    className={`font-note text-2xl font-bold mr-1 ${
                      isDark ? 'text-[#F8E5A5]' : 'text-[#7A4E67]'
                    }`}
                  >
                    Interests:
                  </span>
                  {interests.map((interest, idx) => {
                    const pastelClasses = [
                      'bg-[#BFDDF2] text-[#2F3E4E] -rotate-2',
                      'bg-[#F8E5A5] text-[#3A2E39] rotate-1',
                      'bg-[#C6D8BB] text-[#2B4326] -rotate-1',
                      'bg-[#DCD1F1] text-[#3A2E39] rotate-2',
                    ];
                    return (
                      <span
                        key={interest}
                        className={`clay-sticker font-playful px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-transform duration-300 hover:scale-110 hover:rotate-0 ${
                          isDark
                            ? 'bg-[#46365E] text-[#F5EEF8]'
                            : pastelClasses[idx % pastelClasses.length]
                        }`}
                      >
                        {interest}
                      </span>
                    );
                  })}
                </div>
              </Reveal>
            )}

            {/* 3 Puffy Clay Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {pillars.map((pillar, idx) => {
                const style = PILLAR_STYLES[idx % PILLAR_STYLES.length];
                const Icon = style.icon;
                return (
                  <Reveal key={pillar.title} delay={220 + idx * 80}>
                    <div
                      className={`h-full clay-card clay-card-hover p-5 rounded-[2rem] ${style.tilt} hover:rotate-0 hover:-translate-y-2 ${
                        isDark ? style.darkBg : style.bg
                      }`}
                    >
                      <div
                        className={`clay-pill w-11 h-11 rounded-2xl flex items-center justify-center mb-3.5 ${
                          isDark ? 'bg-[#2D2640] text-[#F8E5A5]' : 'bg-[#FFFCF7] text-[#3A2E39]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4
                        className={`font-display text-lg font-semibold mb-1.5 leading-snug ${
                          isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                        }`}
                      >
                        {pillar.title}
                      </h4>
                      <p
                        className={`text-xs sm:text-[13px] leading-relaxed font-semibold ${
                          isDark ? 'text-[#DDD2EA]' : 'text-[#4F424E]'
                        }`}
                      >
                        {pillar.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
