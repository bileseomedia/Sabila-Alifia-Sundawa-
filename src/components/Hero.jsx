import React from 'react';
import { ArrowUpRight, Sparkles, Heart, Star } from 'lucide-react';
import { EditorialFrame } from './EditorialFrame';
import {
  FlowerDoodle,
  SparkleStar,
  PuffyStar,
  FluffyCloud,
  MiniHeart,
  WashiTape,
  SquiggleLine,
  StickerBadge,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';

export function Hero({ hero, education, onExploreClick, onConnectClick }) {
  const { isDark } = useTheme();

  const nameParts = (hero?.name || 'Sabila Alifia Sundawa').split(' ');
  const firstName = nameParts[0] || 'Sabila';
  const middleName = nameParts[1] || 'Alifia';
  const lastName = nameParts.slice(2).join(' ') || 'Sundawa';

  return (
    <section
      id="home"
      className={`relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 polkadot-soft transition-colors duration-500 ${
        isDark ? 'bg-[#241F33]' : 'bg-[#FFF7EB]'
      }`}
    >
      {/* Large Morphing Organic Pastel Blobs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full animate-blob-morph opacity-70 ${
          isDark ? 'bg-[#46365E]/55' : 'bg-[#F5C6D6]/55'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-16 -right-24 w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full animate-blob-morph opacity-65 ${
          isDark ? 'bg-[#364966]/45' : 'bg-[#BFDDF2]/60'
        }`}
        style={{ animationDelay: '-4s' }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-16 left-[35%] w-64 h-64 rounded-full animate-blob-morph opacity-60 ${
          isDark ? 'bg-[#484030]/45' : 'bg-[#F8E5A5]/65'
        }`}
        style={{ animationDelay: '-7s' }}
      />

      {/* Playful Floating Doodles & Stickers */}
      <FluffyCloud
        className="pointer-events-none absolute top-6 left-[42%] hidden lg:block w-32 h-20 opacity-90 animate-float-slow"
        color={isDark ? '#3B3252' : '#FFFCF7'}
        accentColor={isDark ? '#68598A' : '#BFDDF2'}
      />
      <FlowerDoodle
        className="pointer-events-none hidden sm:block absolute top-28 left-4 sm:left-8 w-14 h-14 sm:w-16 sm:h-16 animate-spin-slow opacity-95 drop-shadow-sm"
        petalColor={isDark ? '#9E6E8B' : '#F5C6D6'}
        centerColor="#F8E5A5"
        strokeColor={isDark ? '#302944' : '#FFFCF7'}
      />
      <SparkleStar
        className="pointer-events-none absolute bottom-14 left-[6%] w-10 h-10 sm:w-12 sm:h-12 animate-twinkle"
        color="#F8E5A5"
        strokeColor={isDark ? '#302944' : '#FFFCF7'}
      />
      <PuffyStar
        className="pointer-events-none hidden sm:block absolute top-14 right-[6%] w-10 h-10 animate-wiggle-soft"
        color="#DCD1F1"
        strokeColor={isDark ? '#302944' : '#FFFCF7'}
      />
      <MiniHeart
        className="pointer-events-none hidden md:block absolute bottom-20 left-[44%] w-9 h-9 animate-float-reverse"
        color="#F5D0B5"
        strokeColor={isDark ? '#302944' : '#FFFCF7'}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Top Playful Sticker Ribbon Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 sm:mb-12 animate-reveal-up">
          <div className="flex flex-wrap items-center gap-2.5">
            <StickerBadge
              bgClass={
                isDark ? 'bg-[#5A446E] text-[#F5C6D6]' : 'bg-[#F5C6D6] text-[#3A2E39]'
              }
              rotate="-rotate-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personal Portfolio</span>
            </StickerBadge>
            <StickerBadge
              bgClass={
                isDark ? 'bg-[#3B4E42] text-[#C6D8BB]' : 'bg-[#C6D8BB] text-[#2F462A]'
              }
              rotate="rotate-2"
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Creative Mind</span>
            </StickerBadge>
          </div>

          <span
            className={`clay-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-playful text-xs sm:text-sm font-semibold ${
              isDark
                ? 'bg-[#3B3252] text-[#F8E5A5]'
                : 'bg-[#FFFCF7] text-[#4E404C]'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#F8E5A5] ring-2 ring-[#F5C6D6]" />
            <span>
              {education?.major || 'S1 Manajemen'} • {education?.university || 'Pradita University'}
            </span>
          </span>
        </div>

        {/* Asymmetric Poster Grid: 7 Cols Bubbly Typography + 5 Cols Scrapbook Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 animate-reveal-up">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`clay-sticker inline-flex items-center gap-2 px-5 py-2 rounded-full font-display text-sm sm:text-base font-semibold -rotate-2 animate-wiggle-soft ${
                  isDark
                    ? 'bg-[#594B2B] text-[#F8E5A5]'
                    : 'bg-[#F8E5A5] text-[#3A2E39]'
                }`}
              >
                <span>Hello!</span>
                <Heart className="w-4 h-4 fill-[#F5C6D6] text-[#C8698D]" />
              </span>
              <span
                className={`font-note text-2xl sm:text-3xl font-bold rotate-1 ${
                  isDark ? 'text-[#DCD1F1]' : 'text-[#8C6D83]'
                }`}
              >
                welcome to my colorful space ~
              </span>
            </div>

            {/* Big Bubbly Irregular Hero Name */}
            <div className="space-y-3">
              <h1
                className={`font-display text-5xl sm:text-6xl xl:text-[74px] font-bold leading-[1.06] tracking-tight text-pop-shadow ${
                  isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                }`}
              >
                <span className="inline-block -rotate-1 hover:rotate-1 transition-transform duration-300">
                  {firstName}
                </span>{' '}
                <span
                  className={`inline-block rotate-1 px-3 py-0.5 rounded-3xl clay-pill ${
                    isDark
                      ? 'bg-[#5A446E] text-[#F5C6D6]'
                      : 'bg-[#F5C6D6] text-[#3A2E39]'
                  }`}
                >
                  {middleName}
                </span>{' '}
                <span
                  className={`block sm:inline-block -rotate-1 mt-2 sm:mt-1 ${
                    isDark ? 'text-[#BFDDF2]' : 'text-[#4B799E]'
                  }`}
                >
                  {lastName}
                </span>
              </h1>

              <div className="flex items-center gap-3 pt-1">
                <SquiggleLine
                  className="w-24 sm:w-28 h-5 shrink-0"
                  color={isDark ? '#F5C6D6' : '#F5C6D6'}
                />
                <p
                  className={`font-playful text-lg sm:text-2xl font-semibold leading-snug ${
                    isDark ? 'text-[#F8E5A5]' : 'text-[#5A4758]'
                  }`}
                >
                  {hero?.headline}
                </p>
              </div>
            </div>

            {/* Soft Puffy Intro Card */}
            <div
              className={`clay-card rounded-3xl p-5 sm:p-6 max-w-2xl -rotate-[0.4deg] ${
                isDark ? 'bg-[#302944]/90' : 'bg-[#FFFCF7]/92'
              }`}
            >
              <p
                className={`text-base sm:text-[17px] leading-relaxed font-semibold ${
                  isDark ? 'text-[#DDD2EA]' : 'text-[#544653]'
                }`}
              >
                {hero?.description}
              </p>
              {/* Quick Focus Mini Bubbles */}
              <div className="flex flex-wrap gap-2 mt-4">
                {[
                  { label: 'Business', bg: 'bg-[#F8E5A5]' },
                  { label: 'E-Commerce', bg: 'bg-[#BFDDF2]' },
                  { label: 'Digital Marketing', bg: 'bg-[#F5C6D6]' },
                  { label: 'Communication', bg: 'bg-[#C6D8BB]' },
                ].map((chip, idx) => (
                  <span
                    key={chip.label}
                    className={`clay-pill px-3 py-1 rounded-full font-playful text-xs font-semibold transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 ${
                      idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                    } ${
                      isDark
                        ? 'bg-[#3B3252] text-[#F5EEF8]'
                        : `${chip.bg} text-[#3A2E39]`
                    }`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Puffy 3D Clay Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreClick}
                className={`group clay-btn font-display flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold tracking-wide ${
                  isDark
                    ? 'bg-[#6F8FB0] text-[#FFF7EB]'
                    : 'bg-[#BFDDF2] text-[#2F3E4E]'
                }`}
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onConnectClick}
                className={`clay-btn font-display flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold tracking-wide ${
                  isDark
                    ? 'bg-[#9E6E8B] text-[#FFF7EB]'
                    : 'bg-[#F5C6D6] text-[#3A2E39]'
                }`}
              >
                <Heart className="w-4 h-4 fill-current opacity-80" />
                <span>Let&apos;s Connect</span>
              </button>
            </div>
          </div>

          {/* Right Column: Playful Scrapbook Arch Portrait */}
          <div className="lg:col-span-5 relative animate-reveal-up group/portrait max-w-md mx-auto lg:max-w-none w-full pt-4">
            {/* Layered Pastel Arch Mats */}
            <div
              aria-hidden="true"
              className={`absolute top-1 -right-2 sm:-right-4 w-full h-full rounded-t-[190px] rounded-b-[2.5rem] rotate-3 transition-transform duration-700 animate-pulse-aura group-hover/portrait:rotate-6 ${
                isDark ? 'bg-[#5A446E]/80' : 'bg-[#DCD1F1]'
              }`}
            />
            <div
              aria-hidden="true"
              className={`absolute -bottom-3 -left-3 w-[88%] h-[88%] rounded-t-[170px] rounded-b-[2.5rem] -rotate-3 transition-transform duration-700 animate-float-reverse ${
                isDark ? 'bg-[#455A4A]/70' : 'bg-[#C6D8BB]'
              }`}
            />

            {/* Washi Tape Corner Accents */}
            <WashiTape
              color="bg-[#F8E5A5]/90"
              rotate="-rotate-[16deg]"
              className="!absolute top-5 left-2 sm:-left-3 z-30 w-24 h-6"
            />
            <WashiTape
              color="bg-[#F5C6D6]/90"
              rotate="rotate-[22deg]"
              className="!absolute bottom-14 -right-3 z-30 w-20 h-6"
            />

            {/* Rotating Sticker Seal Stamp */}
            <div
              aria-hidden="true"
              className={`clay-sticker hidden sm:flex absolute -top-4 -right-4 z-30 w-24 h-24 rounded-full items-center justify-center transition-transform duration-500 group-hover/portrait:scale-110 ${
                isDark
                  ? 'bg-[#3B3252] text-[#F8E5A5]'
                  : 'bg-[#F8E5A5] text-[#3A2E39]'
              }`}
            >
              <svg viewBox="0 0 120 120" className="w-full h-full p-1 animate-spin-slow">
                <defs>
                  <path
                    id="playfulSealPath"
                    d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                  />
                </defs>
                <text fill="currentColor" fontSize="9.2" fontWeight="700" letterSpacing="2">
                  <textPath href="#playfulSealPath" startOffset="0%">
                    CREATIVE • PORTFOLIO • SABILA •
                  </textPath>
                </text>
              </svg>
              <Sparkles className="w-5 h-5 absolute text-[#C8698D]" />
            </div>

            {/* Availability Floating Sticker */}
            <div
              className={`clay-sticker hidden sm:flex items-center gap-2 absolute top-1/2 -left-5 z-30 px-4 py-2 rounded-full -rotate-6 animate-float-slow ${
                isDark
                  ? 'bg-[#3B4E42] text-[#E4EFE0]'
                  : 'bg-[#C6D8BB] text-[#2B4326]'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#467A3C]" />
              </span>
              <span className="font-playful text-xs font-semibold tracking-wide">
                {hero?.availabilityLabel || 'Open to Collaborate'}
              </span>
            </div>

            {/* Main Puffy Portrait Frame */}
            <div
              className={`relative z-20 clay-card rounded-t-[190px] rounded-b-[2.5rem] overflow-hidden p-3.5 transition-transform duration-500 -rotate-1 group-hover/portrait:rotate-0 group-hover/portrait:-translate-y-1.5 ${
                isDark ? 'bg-[#302944]' : 'bg-[#FFFCF7]'
              }`}
            >
              <EditorialFrame
                src={hero?.profileImage}
                alt={hero?.name}
                label={hero?.name || 'Sabila Alifia Sundawa'}
                sublabel="S1 Manajemen • Pradita University"
                aspectClass="aspect-[4/5]"
                className="rounded-t-[176px] rounded-b-[1.8rem]"
                placeholderBg={isDark ? 'bg-[#3B3252]' : 'bg-[#FCE8EF]'}
              />
            </div>

            {/* Cute Caption Sticker Note */}
            <div
              className={`clay-sticker relative sm:absolute z-30 mt-4 sm:mt-0 sm:-bottom-5 sm:-left-6 px-5 py-3 rounded-3xl max-w-[290px] rotate-2 animate-float-reverse ${
                isDark
                  ? 'bg-[#5A446E] text-[#F5EEF8]'
                  : 'bg-[#F5D0B5] text-[#3A2E39]'
              }`}
            >
              <p className="font-playful text-xs sm:text-sm font-semibold leading-snug">
                {hero?.profileCaption} ✦
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
