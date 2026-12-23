import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import { EditorialFrame } from './EditorialFrame';
import { useTheme } from '../context/ThemeContext';
import { normalizeMediaList } from '../utils/media';

export function ProjectModal({ project, onClose, onMediaClick }) {
  const { isDark } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);

  const allSlides = useMemo(() => {
    if (!project) return [];
    const raw = [
      ...(project.coverImage
        ? [
            {
              id: `${project.id}-cover`,
              src: project.coverImage,
              type: 'image',
              title: project.title,
              caption: 'Cover Project',
              category: project.category,
            },
          ]
        : []),
      ...(project.gallery || []),
    ];
    return normalizeMediaList(raw, project.category);
  }, [project]);

  useEffect(() => {
    setActiveIdx(0);
  }, [project]);

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + allSlides.length) % allSlides.length);
  }, [allSlides.length]);

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % allSlides.length);
  }, [allSlides.length]);

  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (allSlides.length > 1 && e.key === 'ArrowLeft') handlePrev();
      if (allSlides.length > 1 && e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, allSlides.length, handlePrev, handleNext, onClose]);

  if (!project) return null;

  const currentSlide = allSlides[activeIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#3A2E39]/60 backdrop-blur-[3px] animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto clay-card rounded-[2.4rem] p-6 sm:p-9 animate-scale-in ${
          isDark
            ? 'bg-[#302944] text-[#F5EEF8]'
            : 'bg-[#FFF7EB] text-[#3A2E39]'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail project"
          className="clay-btn absolute top-5 right-5 p-2.5 rounded-full bg-[#F5C6D6] text-[#3A2E39]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 mb-3 pr-14">
          <span
            className={`clay-pill font-playful inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold px-3.5 py-1 rounded-full ${
              isDark ? 'bg-[#5A446E] text-[#F8E5A5]' : 'bg-[#BFDDF2] text-[#2F3E4E]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {project.category}
          </span>
          {project.period && (
            <span
              className={`clay-pill font-playful text-xs font-semibold px-3 py-1 rounded-full ${
                isDark
                  ? 'bg-[#3B3252] text-[#CFC2DC]'
                  : 'bg-[#F8E5A5] text-[#3A2E39]'
              }`}
            >
              {project.period}
            </span>
          )}
        </div>

        <h3 className="font-display text-3xl sm:text-4xl font-semibold mb-1.5 pr-10 leading-tight">
          {project.title}
        </h3>

        <p
          className={`font-note text-2xl font-bold mb-6 ${
            isDark ? 'text-[#F5C6D6]' : 'text-[#8C5B78]'
          }`}
        >
          Peran: {project.role}
        </p>

        {/* Media Showcase */}
        <div className="mb-7">
          <div className="rounded-[2rem] overflow-hidden clay-card relative group bg-[#FFFCF7] p-2">
            <div className="rounded-[1.4rem] overflow-hidden relative">
              <EditorialFrame
                src={currentSlide?.src}
                mediaType={currentSlide?.type || 'image'}
                alt={currentSlide?.title || project.title}
                label={project.title}
                sublabel="Dokumentasi visual & proses pengerjaan project"
                aspectClass="aspect-[16/9]"
                showVideoControls={currentSlide?.type === 'video'}
              />

              {currentSlide && onMediaClick && (
                <button
                  type="button"
                  onClick={() => onMediaClick(allSlides, activeIdx)}
                  aria-label="Perbesar media"
                  className="clay-btn font-playful absolute top-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFCF7] text-[#3A2E39] text-xs font-semibold"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Perbesar</span>
                </button>
              )}

              {allSlides.length > 1 && (
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="clay-pill font-playful px-3 py-1 rounded-full bg-[#FFFCF7] text-[#3A2E39] text-xs font-semibold pointer-events-auto">
                    {activeIdx + 1} / {allSlides.length}
                  </span>
                  <div className="flex items-center gap-2 pointer-events-auto">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Slide sebelumnya"
                      className="clay-btn p-2 rounded-full bg-[#FFFCF7] text-[#3A2E39]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Slide berikutnya"
                      className="clay-btn p-2 rounded-full bg-[#FFFCF7] text-[#3A2E39]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {currentSlide?.caption && (
            <p
              className={`font-note text-xl font-bold mt-2.5 text-center ${
                isDark ? 'text-[#CFC2DC]' : 'text-[#6A5769]'
              }`}
            >
              {currentSlide.caption}
            </p>
          )}
        </div>

        {/* Detail Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div
            className={`clay-card p-5 rounded-[1.8rem] -rotate-[0.6deg] ${
              isDark ? 'bg-[#3B3252]' : 'bg-[#FDF2CC]'
            }`}
          >
            <h4 className="font-display text-xl font-semibold mb-2">
              Deskripsi Project
            </h4>
            <p
              className={`text-sm leading-relaxed font-semibold ${
                isDark ? 'text-[#DDD2EA]' : 'text-[#544653]'
              }`}
            >
              {project.description}
            </p>
          </div>

          <div
            className={`clay-card p-5 rounded-[1.8rem] rotate-[0.6deg] ${
              isDark ? 'bg-[#463653]' : 'bg-[#FCE8EF]'
            }`}
          >
            <h4 className="font-display text-xl font-semibold mb-2">
              Proses Pengerjaan
            </h4>
            <p
              className={`text-sm leading-relaxed font-semibold ${
                isDark ? 'text-[#DDD2EA]' : 'text-[#544653]'
              }`}
            >
              {project.process}
            </p>
          </div>
        </div>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t-2 border-dashed border-current/10">
            {project.tags.map((tag, idx) => {
              const tagColors = ['bg-[#BFDDF2]', 'bg-[#C6D8BB]', 'bg-[#DCD1F1]', 'bg-[#F5D0B5]'];
              return (
                <span
                  key={tag}
                  className={`clay-pill font-playful text-xs font-semibold px-3.5 py-1.5 rounded-full ${
                    isDark
                      ? 'bg-[#241F33] text-[#F5EEF8]'
                      : `${tagColors[idx % tagColors.length]} text-[#3A2E39]`
                  }`}
                >
                  #{tag}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectModal;
