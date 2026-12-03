import React from 'react';
import type { LoveLetter } from '../data/letters';
import { WaxSeal } from './BotanicalIllustrations';

interface EnvelopeCardProps {
  letter: LoveLetter;
  isOpened: boolean;
  featured?: boolean;
  onClick: () => void;
}

export const EnvelopeCard: React.FC<EnvelopeCardProps> = ({
  letter,
  isOpened,
  featured = false,
  onClick,
}) => {
  const paddedNumber = String(letter.number).padStart(2, '0');

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8521B]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FBF6ED] rounded-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:-rotate-[0.65deg] active:translate-y-0 cursor-pointer"
      aria-label={`Open letter ${letter.number}: ${letter.envelopeTitle}`}
    >
      {/* Cream ribbed-paper envelope with curved flaps & terracotta heart seal matching reference */}
      <div
        className={`relative overflow-hidden rounded-[6px] border p-6 sm:p-7 transition-shadow duration-300 shadow-[0_14px_30px_-14px_rgba(92,68,42,0.22),0_4px_10px_-4px_rgba(92,68,42,0.08)] group-hover:shadow-[0_24px_46px_-14px_rgba(92,68,42,0.3),0_10px_20px_-6px_rgba(92,68,42,0.12)] ${
          featured ? 'border-[#D1A95E]' : 'border-[#D7C8B3]'
        }`}
        style={{ backgroundColor: letter.envelopeColor }}
      >
        {/* Horizontal laid/ribbed texture + subtle grain */}
        <div className="pointer-events-none absolute inset-0 cream-ribbed-paper opacity-90" />
        <div className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-50" />

        {/* Curved envelope flaps matching IMG_5817_5d6591f2.jpeg */}
        <svg
          viewBox="0 0 400 240"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* Left curved side fold */}
          <path
            d="M0 0 L0 240 C78 220, 145 170, 178 112 C125 90, 56 50, 0 0 Z"
            fill={letter.envelopeColor}
            fillOpacity="0.65"
            stroke="#CBB89E"
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
          {/* Right curved side fold */}
          <path
            d="M400 0 L400 240 C322 220, 255 170, 222 112 C275 90, 344 50, 400 0 Z"
            fill={letter.envelopeColor}
            fillOpacity="0.65"
            stroke="#CBB89E"
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
          {/* Bottom curve */}
          <path
            d="M0 240 C86 218, 152 165, 200 105 C248 165, 314 218, 400 240 Z"
            fill={letter.envelopeFlapColor}
            fillOpacity="0.55"
            stroke="#CBB89E"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          {/* Sweeping curved top flap */}
          <path
            d="M2 0 C74 72, 152 108, 200 113 C248 108, 326 72, 398 0 Z"
            fill={letter.envelopeFlapColor}
            stroke="#C3AE92"
            strokeOpacity="0.9"
            strokeWidth="1.2"
          />
        </svg>

        {/* Top row: quiet archival index */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#6D5540] font-semibold">
            <span className="tabular-nums">Letter {paddedNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{isOpened ? 'Opened' : featured ? 'Start Here' : 'Sealed'}</span>
          </div>
          <span className="font-handwriting text-base text-[#8A4A24]">
            {letter.postmarkLocation}
          </span>
        </div>

        {/* Center burnt-orange textured heart clasp */}
        <div className="relative z-20 flex justify-center mt-4 mb-5">
          <div className="transition-transform duration-300 group-hover:scale-108">
            <WaxSeal
              color={letter.waxSealColor}
              size={54}
              broken={isOpened}
            />
          </div>
        </div>

        {/* Clean calligraphy & title centered on the cream envelope */}
        <div className="relative z-10 text-center px-2 pt-1">
          <p className="font-handwriting text-lg sm:text-xl text-[#B44615]">
            {letter.envelopeAddressee}
          </p>
          <h3 className="font-serif-editorial text-xl sm:text-[1.5rem] leading-snug font-semibold text-[#2E2118] text-balance mt-0.5">
            {letter.envelopeTitle}
          </h3>
          <p className="mt-1.5 font-serif-editorial italic text-[0.98rem] leading-snug text-[#6B5443] max-w-md mx-auto">
            {letter.envelopeSubtitle}
          </p>
        </div>

        {/* Bottom envelope footer */}
        <div className="relative z-10 mt-5 pt-3 border-t border-[#D3C1A8]/65 flex items-center justify-between text-sm">
          <span className="font-handwriting text-lg text-[#5B422E]">
            {letter.envelopeFrom}
          </span>
          <span className="font-serif-editorial italic text-sm font-medium text-[#A94214] group-hover:translate-x-1 transition-transform duration-200 whitespace-nowrap shrink-0">
            {isOpened ? 'Read again →' : 'Open letter →'}
          </span>
        </div>
      </div>
    </button>
  );
};
