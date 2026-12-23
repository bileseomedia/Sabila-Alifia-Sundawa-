import React, { useState } from 'react';
import { Eye, Video, Image as ImageIcon } from 'lucide-react';
import { EditorialFrame } from './EditorialFrame';
import { WashiTape } from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';
import { normalizeMediaList } from '../utils/media';

const TAPE_COLORS = [
  'bg-[#F5C6D6]/85',
  'bg-[#BFDDF2]/85',
  'bg-[#F8E5A5]/85',
  'bg-[#C6D8BB]/85',
];

const PLACEHOLDER_BGS = [
  'bg-[#FCE8EF]',
  'bg-[#E1F0FA]',
  'bg-[#EDE7F8]',
  'bg-[#E4EFE0]',
];

/**
 * Komponen galeri scrapbook responsif untuk menampilkan foto & video dokumentasi.
 * Mendukung filter kategori opsional, badge tipe media, caption, washi tape, dan Lightbox.
 */
export function MediaGallery({
  items = [],
  onMediaClick,
  columns = 3,
  aspectClass = 'aspect-[4/3]',
  showCategoryFilter = false,
  fallbackCategory = 'Dokumentasi',
  emptySlots = [],
  className = '',
}) {
  const { isDark } = useTheme();
  const normalized = normalizeMediaList(items, fallbackCategory);

  const categories = showCategoryFilter
    ? ['Semua', ...Array.from(new Set(normalized.map((item) => item.category).filter(Boolean)))]
    : [];

  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'Semua';

  const visibleItems =
    !showCategoryFilter || activeCategory === 'Semua'
      ? normalized
      : normalized.filter((item) => item.category === activeCategory);

  if (normalized.length === 0) {
    if (!emptySlots || emptySlots.length === 0) return null;
    const emptyColClass =
      emptySlots.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3';

    return (
      <div className={`grid ${emptyColClass} gap-6 ${className}`}>
        {emptySlots.map((slot, idx) => (
          <div
            key={slot.label || idx}
            className={`relative clay-card rounded-[2rem] p-3 pb-4 transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${
              idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
            } ${isDark ? 'bg-[#302944]' : 'bg-[#FFFCF7]'}`}
          >
            <WashiTape
              color={TAPE_COLORS[idx % TAPE_COLORS.length]}
              rotate={idx % 2 === 0 ? '-rotate-6' : 'rotate-6'}
              className="!absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 z-10"
            />
            <EditorialFrame
              label={slot.label}
              sublabel={slot.sublabel}
              aspectClass={aspectClass}
              className="rounded-[1.4rem]"
              placeholderBg={isDark ? 'bg-[#3B3252]' : PLACEHOLDER_BGS[idx % PLACEHOLDER_BGS.length]}
            />
          </div>
        ))}
      </div>
    );
  }

  const colClasses =
    {
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    }[columns] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={className}>
      {showCategoryFilter && categories.length > 2 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`font-playful px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? isDark
                      ? 'clay-btn bg-[#F8E5A5] text-[#3A2E39]'
                      : 'clay-btn bg-[#3A2E39] text-[#FFF7EB]'
                    : isDark
                      ? 'clay-pill bg-[#3B3252] text-[#CFC2DC] hover:bg-[#493D66]'
                      : 'clay-pill bg-[#FFFCF7] text-[#544653] hover:bg-[#F8E5A5]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className={`grid ${colClasses} gap-6`}>
        {visibleItems.map((item, idx) => (
          <button
            key={item.id || idx}
            type="button"
            onClick={() => onMediaClick && onMediaClick(visibleItems, idx)}
            className={`group relative text-left clay-card clay-card-hover rounded-[2rem] overflow-visible p-3 pb-4 hover:-translate-y-1.5 hover:rotate-0 active:scale-[0.985] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5C6D6] ${
              idx % 2 === 0 ? '-rotate-[0.8deg]' : 'rotate-[0.8deg]'
            } ${isDark ? 'bg-[#302944]' : 'bg-[#FFFCF7]'}`}
          >
            <WashiTape
              color={TAPE_COLORS[idx % TAPE_COLORS.length]}
              rotate={idx % 2 === 0 ? '-rotate-6' : 'rotate-6'}
              className="!absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 z-20"
            />
            <div className="relative overflow-hidden rounded-[1.4rem]">
              <EditorialFrame
                src={item.src}
                mediaType={item.type}
                alt={item.title || item.category}
                aspectClass={aspectClass}
                showVideoControls={false}
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#3A2E39]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white gap-2 text-xs font-playful font-semibold backdrop-blur-[2px]">
                <Eye className="w-4 h-4" />
                <span>{item.type === 'video' ? 'Putar Video' : 'Perbesar Foto'}</span>
              </div>

              {/* Media Type Badge */}
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                <span className="clay-pill font-playful inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFCF7] text-[#3A2E39] text-[10px] font-semibold">
                  {item.type === 'video' ? (
                    <>
                      <Video className="w-3 h-3" />
                      <span>Video</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-3 h-3" />
                      <span>Foto</span>
                    </>
                  )}
                </span>
              </div>
            </div>

            {(item.title || item.caption || item.category) && (
              <div className="pt-3.5 px-1.5 pb-1 space-y-1">
                {item.category && (
                  <span
                    className={`font-playful inline-block text-[10px] uppercase tracking-wider font-semibold ${
                      isDark ? 'text-[#F8E5A5]' : 'text-[#C25C82]'
                    }`}
                  >
                    {item.category}
                  </span>
                )}
                {item.title && (
                  <p
                    className={`font-display text-base font-semibold leading-snug line-clamp-1 ${
                      isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
                    }`}
                  >
                    {item.title}
                  </p>
                )}
                {item.caption && (
                  <p
                    className={`text-xs line-clamp-2 leading-relaxed font-semibold ${
                      isDark ? 'text-[#CFC2DC]' : 'text-[#6A5769]'
                    }`}
                  >
                    {item.caption}
                  </p>
                )}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MediaGallery;
