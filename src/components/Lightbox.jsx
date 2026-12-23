import React, { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Video, Image as ImageIcon } from 'lucide-react';
import { getMediaType, resolveMediaSrc } from '../utils/media';

/**
 * Lightbox interaktif bergaya Playful Pastel untuk preview foto & video ukuran penuh.
 * Mendukung navigasi tombol prev/next, keyboard (ArrowLeft/ArrowRight/Escape),
 * serta kontrol video tanpa memutar audio otomatis.
 */
export function Lightbox({ media, items = [], initialIndex = 0, onClose }) {
  const normalizedItems = items.length > 0 ? items : media ? [media] : [];
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, media]);

  const hasMultiple = normalizedItems.length > 1;
  const activeItem = normalizedItems[currentIndex] || normalizedItems[0];

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + normalizedItems.length) % normalizedItems.length);
  }, [normalizedItems.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % normalizedItems.length);
  }, [normalizedItems.length]);

  useEffect(() => {
    if (!activeItem) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') handlePrev();
      if (hasMultiple && e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, hasMultiple, handlePrev, handleNext, onClose]);

  if (!activeItem) return null;

  const src = resolveMediaSrc(activeItem.src || activeItem.url);
  const isVideo = getMediaType(activeItem) === 'video';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title || 'Preview Dokumentasi'}
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-[#2D2438]/90 backdrop-blur-[4px] flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in"
    >
      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between gap-3 z-20 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          {activeItem.category && (
            <span className="clay-pill font-playful inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFCF7] text-[#3A2E39] text-xs font-semibold">
              {isVideo ? <Video className="w-3.5 h-3.5" /> : <ImageIcon className="w-3.5 h-3.5" />}
              <span>{activeItem.category}</span>
            </span>
          )}
          {hasMultiple && (
            <span className="clay-pill font-playful px-3 py-1.5 rounded-full bg-[#F8E5A5] text-[#3A2E39] text-xs font-semibold">
              {currentIndex + 1} / {normalizedItems.length}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau media"
          className="pointer-events-auto clay-btn p-2.5 sm:p-3 rounded-full bg-[#F5C6D6] text-[#3A2E39]"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Prev / Next Navigation Buttons */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Media sebelumnya"
            className="clay-btn absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-[#BFDDF2] text-[#2F3E4E]"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Media berikutnya"
            className="clay-btn absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-[#BFDDF2] text-[#2F3E4E]"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </>
      )}

      {/* Main Media Container */}
      <div
        key={src}
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl w-full flex flex-col items-center animate-scale-in"
      >
        <div className="clay-card p-2.5 sm:p-3 rounded-[2rem] bg-[#FFFCF7]">
          {isVideo ? (
            <video
              src={src}
              controls
              playsInline
              preload="metadata"
              className="max-h-[70vh] w-auto max-w-full rounded-[1.4rem] bg-black"
            />
          ) : (
            <img
              src={src}
              alt={activeItem.title || 'Preview Dokumentasi'}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-[1.4rem]"
            />
          )}
        </div>

        {(activeItem.title || activeItem.caption) && (
          <div className="mt-5 text-center text-[#FFF7EB] max-w-2xl px-4">
            {activeItem.title && (
              <h4 className="font-display text-2xl sm:text-3xl font-semibold">
                {activeItem.title}
              </h4>
            )}
            {activeItem.caption && (
              <p className="text-sm text-[#EFE4F5] mt-1.5 leading-relaxed font-semibold">
                {activeItem.caption}
              </p>
            )}
          </div>
        )}

        {/* Dots Indicator */}
        {hasMultiple && (
          <div className="flex items-center justify-center gap-2 mt-5">
            {normalizedItems.map((item, idx) => (
              <button
                key={item.id || idx}
                type="button"
                aria-label={`Lihat media ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'w-8 bg-[#F8E5A5]'
                    : 'w-2.5 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Lightbox;
