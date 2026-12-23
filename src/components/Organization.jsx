import React from 'react';
import { Award, Users, Pin, Sparkles } from 'lucide-react';
import { MediaGallery } from './MediaGallery';
import { Reveal } from './Reveal';
import {
  SectionRibbon,
  WashiTape,
  FlowerDoodle,
  SparkleStar,
  MiniHeart,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';

export function Organization({ organizations, onMediaClick }) {
  const { isDark } = useTheme();

  const himmaData = organizations?.himma || {
    name: 'Himpunan Mahasiswa Manajemen (HIMMA)',
    role: 'Divisi Publikasi dan Dokumentasi',
    description:
      'Pembuatan konten publikasi kegiatan organisasi serta dokumentasi acara.',
    highlights: ['Publikasi Kegiatan', 'Dokumentasi Acara', 'Visual Informasi'],
  };

  const leadershipData = organizations?.leadership || {
    title: 'Ketua Pelaksana PKKMB Program Studi Manajemen',
    theme: 'Embrace Your Inner Light, Celebrate Your New Journey.',
    description:
      'Pengalaman dalam mengoordinasikan kegiatan, bekerja sama dengan tim, mengatur pelaksanaan acara, dan memastikan kegiatan berjalan sesuai rencana.',
    highlights: [
      'Koordinasi Tim',
      'Manajemen Acara',
      'Perencanaan Eksekusi',
      'Komunikasi Lintas Divisi',
    ],
  };

  const galleryItems = organizations?.gallery || [];

  return (
    <section
      id="organization"
      className={`relative overflow-hidden py-16 sm:py-24 polkadot-soft transition-colors duration-500 ${
        isDark ? 'bg-[#332D42]' : 'bg-[#FDF2CC]'
      }`}
    >
      {/* Scrapbook Doodles */}
      <FlowerDoodle
        className="pointer-events-none hidden sm:block absolute top-10 right-8 w-16 h-16 animate-spin-slow opacity-95"
        petalColor="#F5C6D6"
        centerColor="#FFFCF7"
        strokeColor={isDark ? '#332D42' : '#FFFCF7'}
      />
      <SparkleStar
        className="pointer-events-none absolute top-32 left-5 w-10 h-10 animate-twinkle"
        color="#BFDDF2"
        strokeColor={isDark ? '#332D42' : '#FFFCF7'}
      />
      <MiniHeart
        className="pointer-events-none hidden md:block absolute bottom-12 right-10 w-10 h-10 animate-float-slow"
        color="#F5C6D6"
        strokeColor={isDark ? '#332D42' : '#FFFCF7'}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionRibbon
            badge="03 / Campus & Leadership"
            title="Beyond the"
            highlightWord="Classroom"
            badgeBg="bg-[#DCD1F1] text-[#3A2E39]"
            highlightColor="text-[#C25C82]"
            darkBadgeBg="bg-[#5A446E] text-[#DCD1F1]"
            darkHighlightColor="text-[#F8E5A5]"
          />
          <span
            className={`font-note text-3xl font-bold -rotate-2 ${
              isDark ? 'text-[#F8E5A5]' : 'text-[#8C5B3A]'
            }`}
          >
            scrapbook memories ✦
          </span>
        </Reveal>

        {/* Distinct Scrapbook Collage Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Leadership Poster Card: PKKMB */}
          <Reveal direction="right" className="lg:col-span-7">
            <div
              className={`relative h-full clay-card clay-card-hover rounded-[2.4rem] p-7 sm:p-10 flex flex-col justify-between -rotate-1 hover:rotate-0 hover:-translate-y-1.5 ${
                isDark ? 'bg-[#4B3957]' : 'bg-[#F5C6D6]'
              }`}
            >
              {/* Washi tape corners */}
              <WashiTape
                color="bg-[#BFDDF2]/90"
                rotate="-rotate-12"
                className="!absolute -top-3 left-8 w-24 h-6"
              />
              <WashiTape
                color="bg-[#F8E5A5]/90"
                rotate="rotate-12"
                className="!absolute -top-3 right-8 w-24 h-6"
              />

              <div className="relative z-10 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`clay-sticker font-playful inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider -rotate-1 ${
                      isDark ? 'bg-[#594B2B] text-[#F8E5A5]' : 'bg-[#F8E5A5] text-[#3A2E39]'
                    }`}
                  >
                    <Award className="w-4 h-4" />
                    <span>Leadership Spotlight</span>
                  </span>
                  <span className="font-note text-2xl font-bold opacity-85">
                    proud moment!
                  </span>
                </div>

                <h3
                  className={`font-display text-2xl sm:text-4xl font-semibold leading-tight text-pop-shadow ${
                    isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                  }`}
                >
                  {leadershipData.title}
                </h3>

                {/* Cute Speech-Bubble Quote */}
                <blockquote
                  className={`clay-card p-5 rounded-[1.8rem] relative rotate-[0.5deg] ${
                    isDark ? 'bg-[#302944] text-[#F8E5A5]' : 'bg-[#FFFCF7] text-[#3A2E39]'
                  }`}
                >
                  <span
                    className={`font-playful text-[11px] uppercase tracking-[0.16em] font-semibold inline-flex items-center gap-1 mb-1 ${
                      isDark ? 'text-[#F5C6D6]' : 'text-[#C25C82]'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" /> Tema Kegiatan
                  </span>
                  <p className="font-display text-lg sm:text-2xl font-medium leading-snug">
                    “{leadershipData.theme}”
                  </p>
                </blockquote>

                <p
                  className={`text-sm sm:text-base leading-relaxed font-semibold ${
                    isDark ? 'text-[#EFE4F5]' : 'text-[#4B3A47]'
                  }`}
                >
                  {leadershipData.description}
                </p>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t-2 border-dashed border-white/60 dark:border-white/15 flex flex-wrap gap-2.5">
                {(leadershipData.highlights || []).map((item, idx) => (
                  <span
                    key={item}
                    className={`clay-pill font-playful text-xs font-semibold px-3.5 py-1.5 rounded-full transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                      idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                    } ${
                      isDark ? 'bg-[#302944] text-[#F5EEF8]' : 'bg-[#FFFCF7] text-[#3A2E39]'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Organization Memo Pinboard Card: HIMMA */}
          <Reveal direction="left" delay={100} className="lg:col-span-5">
            <div
              className={`relative h-full clay-card clay-card-hover rounded-[2.4rem] p-7 sm:p-9 flex flex-col justify-between rotate-1 hover:rotate-0 hover:-translate-y-1.5 ${
                isDark ? 'bg-[#3E355B]' : 'bg-[#DCD1F1]'
              }`}
            >
              {/* Cute 3D Pushpin Button */}
              <div
                aria-hidden="true"
                className="clay-sticker absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#F5D0B5] text-[#8C4F32] flex items-center justify-center"
              >
                <Pin className="w-4 h-4 fill-current" />
              </div>

              <div className="space-y-4 pt-3">
                <span
                  className={`clay-sticker font-playful inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold px-4 py-1.5 rounded-full rotate-1 ${
                    isDark ? 'bg-[#2E4259] text-[#BFDDF2]' : 'bg-[#BFDDF2] text-[#2F3E4E]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Organization</span>
                </span>

                <h3
                  className={`font-display text-2xl sm:text-3xl font-semibold leading-snug ${
                    isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                  }`}
                >
                  {himmaData.name}
                </h3>

                <div
                  className={`clay-pill inline-block px-4 py-2 rounded-2xl -rotate-1 ${
                    isDark ? 'bg-[#302944] text-[#F8E5A5]' : 'bg-[#FFFCF7] text-[#5B477D]'
                  }`}
                >
                  <p className="font-playful text-sm sm:text-base font-semibold">
                    {himmaData.role}
                  </p>
                </div>

                <p
                  className={`text-sm sm:text-base leading-relaxed font-semibold ${
                    isDark ? 'text-[#E3D8F3]' : 'text-[#4B3F5B]'
                  }`}
                >
                  {himmaData.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t-2 border-dashed border-white/60 dark:border-white/15 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {(himmaData.highlights || []).map((tag) => (
                    <span
                      key={tag}
                      className={`clay-pill font-playful text-xs font-semibold px-3.5 py-1.5 rounded-full ${
                        isDark ? 'bg-[#302944] text-[#F5EEF8]' : 'bg-[#FFFCF7] text-[#3A2E39]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p
                  className={`font-note text-xl font-bold ${
                    isDark ? 'text-[#DCD1F1]' : 'text-[#5B477D]'
                  }`}
                >
                  Publikasi visual &amp; dokumentasi acara program studi ✦
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Organization & Leadership Scrapbook Media Gallery */}
        <Reveal delay={140} className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <h4
                className={`font-display text-2xl sm:text-3xl font-semibold ${
                  isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                }`}
              >
                Dokumentasi HIMMA &amp; PKKMB
              </h4>
            </div>
            <span
              className={`clay-sticker font-playful text-xs font-semibold px-4 py-1.5 rounded-full rotate-2 ${
                isDark ? 'bg-[#3B4E42] text-[#C6D8BB]' : 'bg-[#C6D8BB] text-[#2B4326]'
              }`}
            >
              Foto &amp; Video Kegiatan
            </span>
          </div>

          <MediaGallery
            items={galleryItems}
            onMediaClick={onMediaClick}
            columns={4}
            aspectClass="aspect-[4/3]"
            showCategoryFilter
            fallbackCategory="HIMMA & PKKMB"
            emptySlots={[
              {
                label: 'Dokumentasi PKKMB Manajemen',
                sublabel: 'Embrace Your Inner Light, Celebrate Your New Journey.',
              },
              {
                label: 'Publikasi HIMMA',
                sublabel: 'Konten visual kegiatan Himpunan Mahasiswa Manajemen.',
              },
              {
                label: 'Kolaborasi Kepanitiaan',
                sublabel: 'Ruang foto & video dokumentasi acara program studi.',
              },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

export default Organization;
