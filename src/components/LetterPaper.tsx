import React from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import type { LoveLetter } from '../data/letters';
import { BotanicalSprig, SunflowerCornerFrame } from './BotanicalIllustrations';

interface LetterPaperProps {
  letter: LoveLetter;
  totalLetters: number;
  transitionDirection: 'next' | 'prev' | 'initial';
  onPrevious: () => void;
  onNext: () => void;
  onBackToEnvelopes: () => void;
  onReplayOpening: () => void;
}

export const LetterPaper: React.FC<LetterPaperProps> = ({
  letter,
  totalLetters,
  transitionDirection,
  onPrevious,
  onNext,
  onBackToEnvelopes,
  onReplayOpening,
}) => {
  const isFirst = letter.number === 1;
  const isLast = letter.number === totalLetters;

  const animationClass =
    transitionDirection === 'prev'
      ? 'animate-letter-prev'
      : transitionDirection === 'next'
        ? 'animate-letter-next'
        : 'animate-soft-fade';

  return (
    <section
      className="relative z-10 w-full max-w-[850px] mx-auto px-4 sm:px-8 pt-6 pb-16"
      aria-label={`Letter ${letter.number}: ${letter.letterTitle}`}
    >
      {/* Top quiet utility row */}
      <div className="flex items-center justify-between gap-4 mb-6 text-sm text-[#6E5242]">
        <button
          type="button"
          onClick={onBackToEnvelopes}
          className="inline-flex items-center gap-2 font-serif-editorial text-base text-[#6A2B0E] hover:text-[#421A07] bg-[#FBF6ED]/80 backdrop-blur-[2px] transition-colors cursor-pointer py-1.5 px-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8521B]/50 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Envelopes</span>
        </button>

        <button
          type="button"
          onClick={onReplayOpening}
          className="inline-flex items-center gap-1.5 font-serif-editorial italic text-sm text-[#6E4D38] hover:text-[#B44615] bg-[#FBF6ED]/80 backdrop-blur-[2px] transition-colors cursor-pointer py-1.5 px-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8521B]/50 whitespace-nowrap shrink-0"
          title="Watch the envelope open again"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Opening</span>
        </button>
      </div>

      {/* Physical handwritten letter sheet framed by uploaded sunflower mat & corner botanicals */}
      <div className="relative p-3 sm:p-4 rounded-[8px] shadow-[0_24px_56px_-18px_rgba(78,52,20,0.3)]">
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

        {/* Four botanical sunflower corner frames */}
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

        <article
          key={letter.id}
          className={`relative z-10 letter-paper-surface deckled-paper-edge px-7 py-10 sm:px-14 sm:py-14 rounded-[3px] ${animationClass}`}
        >
          {/* Subtle cotton paper grain */}
          <div className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-75" />

          {/* Subtle golden-ochre inner frame hairline */}
          <div
            className="pointer-events-none absolute inset-3.5 sm:inset-5 border border-[#C9A255]/35 rounded-[2px]"
            aria-hidden="true"
          />

          {/* Subtle horizontal fold crease across the middle from being folded inside the envelope */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[49%] h-7 paper-fold-crease"
            aria-hidden="true"
          />

          {/* Delicate archival corner flower & date header */}
          <header className="relative z-10 flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#D9C6AF]/75">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D54] tabular-nums">
                Letter {letter.number} of {totalLetters}
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl sm:text-[2.25rem] leading-tight font-semibold text-[#2E2018] text-balance">
                {letter.letterTitle}
              </h2>
              <p className="mt-1 font-serif-editorial italic text-base text-[#785E4B]">
                {letter.writtenDate}
              </p>
            </div>

            <div className="shrink-0 pt-1">
              <BotanicalSprig motif={letter.motif} />
            </div>
          </header>

          {/* Handwritten body text */}
          <div className="relative z-10 mt-8 max-w-[62ch]">
            <p className="font-handwriting text-[1.75rem] sm:text-[2rem] text-[#B44615] leading-snug mb-6">
              {letter.salutation}
            </p>

            <div className="space-y-6">
              {letter.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-handwriting text-[1.45rem] sm:text-[1.62rem] leading-[1.66] text-[#33231D] tracking-[0.005em]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Closing & delicate handwritten signature */}
            <div className="mt-10 pt-4 flex flex-col items-end text-right">
              <p className="font-handwriting text-[1.5rem] sm:text-[1.68rem] text-[#5C4030]">
                {letter.closing}
              </p>
              <div className="mt-1 inline-flex items-center gap-2.5">
                <span className="font-handwriting text-[2.1rem] sm:text-[2.35rem] font-semibold text-[#B44615] -rotate-2">
                  {letter.signature}
                </span>
                {/* Delicate hand-inked tiny heart flourish */}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-[#C8521B] opacity-85 translate-y-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M12 20C12 20 4 14.2 4 8.8C4 6 6.2 4 8.7 4C10.3 4 11.4 4.8 12 6C12.6 4.8 13.7 4 15.3 4C17.8 4 20 6 20 8.8C20 14.2 12 20 12 20Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="currentColor"
                    fillOpacity="0.22"
                  />
                </svg>
              </div>
            </div>

            {/* Optional handwritten Postscript */}
            {letter.postscript && (
              <p className="mt-8 pt-5 border-t border-dashed border-[#D8C2B7]/75 font-handwriting text-[1.32rem] sm:text-[1.45rem] text-[#6E4937] leading-relaxed">
                {letter.postscript}
              </p>
            )}
          </div>
        </article>
      </div>

      {/* Bottom Letter Navigation Controls */}
      <nav
        aria-label="Letter navigation"
        className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#D7C4AC]/70"
      >
        <button
          type="button"
          onClick={onPrevious}
          disabled={isFirst}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md font-serif-editorial text-base transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] ${
            isFirst
              ? 'text-[#7C6755] bg-[#FBF6ED]/65 cursor-not-allowed opacity-65'
              : 'text-[#6A2D11] bg-[#F4E9D8] hover:bg-[#EAD9BF] hover:-translate-x-0.5 border border-[#D4BEA0] cursor-pointer shadow-xs'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Letter</span>
        </button>

        <div className="flex items-center gap-4 text-sm text-[#4D3424] bg-[#FBF6ED]/82 backdrop-blur-[2px] px-4 py-1 rounded-md">
          <span className="font-serif-editorial text-base tabular-nums">
            Letter {letter.number} of {totalLetters}
          </span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onBackToEnvelopes}
            className="font-serif-editorial underline underline-offset-4 hover:text-[#B44615] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-2"
          >
            Back to Envelopes
          </button>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md font-serif-editorial text-base font-medium text-[#FAF5EF] bg-[#B44615] hover:bg-[#95370E] hover:translate-x-0.5 transition-all duration-200 shadow-[0_8px_20px_-6px_rgba(149,55,14,0.45)] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <span>{isLast ? 'Final Message' : 'Next Letter'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </nav>
    </section>
  );
};
