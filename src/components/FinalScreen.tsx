import React from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { ARCHIVE_CONFIG } from '../data/letters';
import {
  BotanicalSprig,
  SunflowerCornerFrame,
  WaxSeal,
} from './BotanicalIllustrations';

interface FinalScreenProps {
  openedCount: number;
  totalLetters: number;
  onReadAgain: () => void;
  onBackToEnvelopes: () => void;
}

export const FinalScreen: React.FC<FinalScreenProps> = ({
  openedCount,
  totalLetters,
  onReadAgain,
  onBackToEnvelopes,
}) => {
  return (
    <section
      className="relative z-10 min-h-[calc(100vh-88px)] flex items-center justify-center px-4 sm:px-8 py-12"
      aria-label="Final keepsake message"
    >
      <div className="relative w-full max-w-[740px] p-3 sm:p-4 rounded-[8px] shadow-[0_24px_56px_-18px_rgba(78,52,20,0.3)]">
        {/* Uploaded sunflower photo frame backing */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[8px] overflow-hidden border border-[#C79B44]/55"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/IMG_5815_eb04c859.jpeg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-[#2E1B0B]/12" />
        </div>

        <SunflowerCornerFrame
          size={106}
          className="pointer-events-none absolute -top-5 -left-5 z-20 hidden sm:block opacity-95"
        />
        <SunflowerCornerFrame
          size={106}
          className="pointer-events-none absolute -top-5 -right-5 z-20 -scale-x-100 hidden sm:block opacity-95"
        />
        <SunflowerCornerFrame
          size={106}
          className="pointer-events-none absolute -bottom-5 -left-5 z-20 -scale-y-100 hidden sm:block opacity-95"
        />
        <SunflowerCornerFrame
          size={106}
          className="pointer-events-none absolute -bottom-5 -right-5 z-20 rotate-180 hidden sm:block opacity-95"
        />

        <div className="relative z-10 w-full letter-paper-surface deckled-paper-edge px-8 py-12 sm:px-14 sm:py-16 text-center animate-soft-fade">
          <div className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-75" />
          <div
            className="pointer-events-none absolute inset-3.5 sm:inset-5 border border-[#C9A255]/35 rounded-[2px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="flex items-center gap-4 mb-6">
              <BotanicalSprig motif="sunflower" className="opacity-95 -scale-x-100" />
              <WaxSeal color="#C8521B" size={56} />
              <BotanicalSprig motif="sunflower" className="opacity-95" />
            </div>

            <p className="text-xs tracking-[0.22em] uppercase text-[#8A6D54] tabular-nums">
              {openedCount} of {totalLetters} letters opened
            </p>

            <blockquote className="mt-6 font-serif-editorial italic text-3xl sm:text-[2.45rem] leading-[1.3] text-[#4A2511] text-balance max-w-xl">
              “{ARCHIVE_CONFIG.finalQuote}”
            </blockquote>

            <div className="w-16 h-px bg-[#D2BC9E] my-7" aria-hidden="true" />

            <p className="font-handwriting text-[1.55rem] sm:text-[1.78rem] leading-relaxed text-[#3B2A20] max-w-lg">
              {ARCHIVE_CONFIG.finalNote}
            </p>

            <p className="mt-7 font-handwriting text-3xl text-[#B44615] -rotate-1">
              {ARCHIVE_CONFIG.finalSignature}
            </p>

            <div className="mt-10 pt-7 border-t border-[#D8C5AE]/70 w-full flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={onReadAgain}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-[#B44615] hover:bg-[#95370E] text-[#FAF5EF] font-serif-editorial text-base font-medium shadow-[0_8px_20px_-6px_rgba(149,55,14,0.42)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Read Letters Again</span>
              </button>

              <button
                type="button"
                onClick={onBackToEnvelopes}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#F4E9D8] hover:bg-[#EAD9BF] text-[#6A2D11] border border-[#D4BEA0] font-serif-editorial text-base transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Envelopes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
