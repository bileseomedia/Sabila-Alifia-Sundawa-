import React, { useState } from 'react';
import { Play, Camera } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { resolveMediaSrc } from '../utils/media';

export function EditorialFrame({
  src,
  mediaType = 'image',
  alt,
  label,
  sublabel,
  className = '',
  aspectClass = 'aspect-[4/5]',
  fit = 'cover',
  showVideoControls = false,
  placeholderBg = '',
}) {
  const { isDark } = useTheme();
  const [hasError, setHasError] = useState(false);

  const safeSrc = resolveMediaSrc(src);
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  if (safeSrc && !hasError) {
    return (
      <div
        className={`relative overflow-hidden group ${aspectClass} ${className} ${
          isDark ? 'bg-[#302944]' : 'bg-[#FFF7EB]'
        }`}
      >
        {mediaType === 'video' ? (
          <>
            <video
              src={safeSrc}
              controls={showVideoControls}
              muted={!showVideoControls}
              playsInline
              preload="metadata"
              onError={() => setHasError(true)}
              className={`w-full h-full ${fitClass} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
            />
            {!showVideoControls && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#3A2E39]/20 group-hover:bg-[#3A2E39]/30 transition-colors">
                <span className="clay-sticker w-14 h-14 rounded-full bg-[#FFFCF7] text-[#3A2E39] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 ml-0.5 fill-[#F5C6D6] text-[#3A2E39]" />
                </span>
              </div>
            )}
          </>
        ) : (
          <img
            src={safeSrc}
            alt={alt || label || 'Dokumentasi Sabila Alifia Sundawa'}
            loading="lazy"
            onError={() => setHasError(true)}
            className={`w-full h-full ${fitClass} transition-transform duration-700 ease-out group-hover:scale-105`}
          />
        )}
      </div>
    );
  }

  // Cute playful pastel illustration placeholder when photo/video hasn't been uploaded yet
  return (
    <div
      className={`relative overflow-hidden flex flex-col items-center justify-center p-5 text-center select-none transition-colors duration-500 polkadot-soft ${aspectClass} ${className} ${
        placeholderBg ||
        (isDark
          ? 'bg-[#3B3252] text-[#F5EEF8]'
          : 'bg-[#FFF7EB] text-[#3A2E39]')
      }`}
    >
      {/* Cute decorative floating corner blobs */}
      <div
        aria-hidden="true"
        className={`absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-75 ${
          isDark ? 'bg-[#5A446E]/55' : 'bg-[#F5C6D6]/65'
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute -bottom-5 -left-5 w-16 h-16 rounded-full opacity-75 ${
          isDark ? 'bg-[#455670]/55' : 'bg-[#BFDDF2]/65'
        }`}
      />

      {/* Playful Polaroid Camera Sticker */}
      <div className="relative z-10 mb-3 flex items-center justify-center">
        <div
          className={`clay-sticker w-16 h-16 sm:w-20 sm:h-20 rounded-3xl flex items-center justify-center -rotate-6 transition-transform duration-500 group-hover:rotate-3 group-hover:scale-110 ${
            isDark ? 'bg-[#4E3E66] text-[#F8E5A5]' : 'bg-[#F8E5A5] text-[#3A2E39]'
          }`}
        >
          <Camera className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
        </div>
        <span
          aria-hidden="true"
          className={`absolute -top-2 -right-3 w-6 h-6 rounded-full clay-pill flex items-center justify-center text-[11px] font-bold rotate-12 ${
            isDark ? 'bg-[#6F537B] text-[#FFF7EB]' : 'bg-[#F5C6D6] text-[#3A2E39]'
          }`}
        >
          ✦
        </span>
      </div>

      <span className="relative z-10 font-display text-sm sm:text-base font-semibold leading-snug max-w-[230px]">
        {label || 'Ruang Dokumentasi Visual'}
      </span>
      {sublabel && (
        <span
          className={`relative z-10 text-xs mt-1.5 max-w-[230px] leading-relaxed font-semibold ${
            isDark ? 'text-[#CFC2DC]' : 'text-[#6A5769]'
          }`}
        >
          {sublabel}
        </span>
      )}
    </div>
  );
}

export default EditorialFrame;
