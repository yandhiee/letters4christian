import React, { useState } from 'react';
import { ARCHIVE_CONFIG } from '../data/letters';
import { SunflowerCornerFrame, WaxSeal } from './BotanicalIllustrations';

interface WelcomeScreenProps {
  onEnterArchive: () => void;
  onOpenBirthdayLetter: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onEnterArchive,
  onOpenBirthdayLetter,
}) => {
  const [animStage, setAnimStage] = useState<'idle' | 'breaking' | 'opening' | 'fading'>('idle');

  const triggerOpen = (action: 'archive' | 'birthday') => {
    if (animStage !== 'idle') return;
    setAnimStage('breaking');
    window.setTimeout(() => setAnimStage('opening'), 480);
    window.setTimeout(() => setAnimStage('fading'), 1220);
    window.setTimeout(() => {
      if (action === 'birthday') {
        onOpenBirthdayLetter();
      } else {
        onEnterArchive();
      }
    }, 1650);
  };

  const handleOpenClick = () => triggerOpen('archive');

  const isSealBroken = animStage === 'opening' || animStage === 'fading';
  const isFlapOpen = animStage === 'opening' || animStage === 'fading';

  return (
    <main
      className={`relative z-10 min-h-[calc(100vh-76px)] flex flex-col items-center justify-center px-5 py-10 text-center transition-all duration-500 ${
        animStage === 'fading' ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Poetic Header */}
      <div className="max-w-2xl mx-auto animate-soft-fade">
        <p className="text-xs tracking-[0.24em] uppercase text-[#7E5A3E] mb-4">
          Personal Love Archive
        </p>
        <h1 className="font-serif-editorial text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.12] font-semibold text-[#2E2018] text-balance">
          {ARCHIVE_CONFIG.welcomeTitle}
        </h1>
        <p className="mt-4 font-serif-editorial italic text-xl sm:text-2xl text-[#634838] max-w-xl mx-auto leading-relaxed">
          {ARCHIVE_CONFIG.welcomeSubtitle}
        </p>
      </div>

      {/* Centered Hero Cream Ribbed Envelope framed by Sunflowers */}
      <div className="relative mt-10 sm:mt-12 p-4 sm:p-6 rounded-xl shadow-[0_22px_50px_-18px_rgba(78,52,20,0.3)] overflow-visible">
        {/* Subtle sunflower photo mat framing the welcome envelope */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden border border-[#C99B3E]/45"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/IMG_5815_eb04c859.jpeg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-[#3B2310]/15" />
        </div>

        <SunflowerCornerFrame
          size={86}
          className="pointer-events-none absolute -top-5 -left-5 z-30 opacity-95"
        />
        <SunflowerCornerFrame
          size={86}
          className="pointer-events-none absolute -bottom-5 -right-5 z-30 rotate-180 opacity-95"
        />

        <div className="relative z-10 perspective-1200 w-[300px] sm:w-[400px] h-[200px] sm:h-[244px]">
          <div
            onClick={handleOpenClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenClick();
              }
            }}
            aria-label="Open welcome envelope"
            className="group relative w-full h-full preserve-3d cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:-rotate-[0.6deg] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8521B]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FBF6ED] rounded-[8px]"
          >
            {/* Inner cream envelope lining */}
            <div className="absolute inset-0 rounded-[8px] bg-[#E5D6C1] border border-[#C9B69B] shadow-[0_18px_40px_-12px_rgba(52,32,14,0.35)] overflow-hidden">
              <div className="absolute inset-0 cream-ribbed-paper opacity-90" />
            </div>

            {/* Glimpse of keepsake card peeking inside when opened */}
            <div
              className="absolute left-5 right-5 top-3 h-[155px] rounded-t-[4px] letter-paper-surface border border-[#D4BEB2]/75 px-5 pt-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                zIndex: isFlapOpen ? 24 : 8,
                transform: isFlapOpen ? 'translateY(-64px)' : 'translateY(10px)',
              }}
            >
              <p className="font-handwriting text-xl sm:text-2xl text-[#B44615] text-center mt-2">
                {ARCHIVE_CONFIG.welcomeEnvelopeTo}
              </p>
              <p className="font-serif-editorial italic text-sm text-[#6B503E] text-center mt-1">
                Seventeen letters kept waiting just for you…
              </p>
            </div>

            {/* Cream Ribbed Envelope curved front pocket */}
            <div className="absolute inset-0 z-20 pointer-events-none rounded-[8px] overflow-hidden">
              <svg viewBox="0 0 400 244" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M0 0 L0 244 C78 224, 145 174, 178 118 C125 94, 56 54, 0 0 Z"
                  fill="#F4ECE0"
                  stroke="#C9B69B"
                  strokeWidth="1.1"
                />
                <path
                  d="M400 0 L400 244 C322 224, 255 174, 222 118 C275 94, 344 54, 400 0 Z"
                  fill="#F4ECE0"
                  stroke="#C9B69B"
                  strokeWidth="1.1"
                />
                <path
                  d="M0 244 C86 220, 152 168, 200 110 C248 168, 314 220, 400 244 Z"
                  fill="#EFE4D3"
                  stroke="#C4AF92"
                  strokeWidth="1.1"
                />
              </svg>
              <div className="absolute inset-0 cream-ribbed-paper opacity-65" />
              <div className="absolute bottom-3.5 left-0 right-0 px-5 flex items-end justify-between">
                <span className="font-handwriting text-lg sm:text-xl text-[#B44615]">
                  {ARCHIVE_CONFIG.welcomeEnvelopeTo}
                </span>
                <span className="font-handwriting text-base sm:text-lg text-[#5B422E]">
                  {ARCHIVE_CONFIG.welcomeEnvelopeFrom}
                </span>
              </div>
            </div>

            {/* 3D Curved Top Flap */}
            <div
              className="absolute top-0 left-0 right-0 h-[145px] sm:h-[172px] origin-top preserve-3d transition-transform duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
              style={{
                zIndex: isFlapOpen ? 5 : 30,
                transform: isFlapOpen ? 'rotateX(174deg)' : 'rotateX(0deg)',
              }}
            >
              <svg
                viewBox="0 0 400 172"
                preserveAspectRatio="none"
                className="w-full h-full backface-hidden drop-shadow-[0_4px_8px_rgba(92,68,42,0.12)]"
              >
                <path
                  d="M2 0 C74 86, 152 132, 200 138 C248 132, 326 86, 398 0 Z"
                  fill="#EFE4D3"
                  stroke="#C3AE92"
                  strokeWidth="1.2"
                />
              </svg>
              <svg
                viewBox="0 0 400 172"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full backface-hidden"
                style={{ transform: 'rotateX(180deg)' }}
              >
                <path
                  d="M2 0 C74 86, 152 132, 200 138 C248 132, 326 86, 398 0 Z"
                  fill="#E5D6C1"
                  stroke="#C3AE92"
                  strokeWidth="1"
                />
              </svg>
            </div>

            {/* Center Terracotta Heart Seal */}
            {!isSealBroken && (
              <div
                className={`absolute left-1/2 top-[53%] z-40 pointer-events-none ${
                  animStage === 'breaking'
                    ? 'animate-seal-break'
                    : '-translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:scale-105'
                }`}
              >
                <WaxSeal color="#C8521B" size={60} />
              </div>
            )}

            {/* Tiny burst hearts when breaking */}
            {animStage === 'breaking' && (
              <div className="absolute left-1/2 top-[48%] z-50 pointer-events-none">
                {[
                  { tx: '-38px', ty: '-72px', rot: '-14deg' },
                  { tx: '36px', ty: '-78px', rot: '14deg' },
                  { tx: '0px', ty: '-94px', rot: '4deg' },
                ].map((h, i) => (
                  <div
                    key={i}
                    className="absolute animate-burst-heart"
                    style={
                      {
                        '--tx': h.tx,
                        '--ty': h.ty,
                        '--rot': h.rot,
                      } as React.CSSProperties
                    }
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#C8521B">
                      <path d="M12 20.5C12 20.5 3.5 14.8 3.5 8.8C3.5 5.9 5.8 3.8 8.4 3.8C10.1 3.8 11.4 4.7 12 5.9C12.6 4.7 13.9 3.8 15.6 3.8C18.2 3.8 20.5 5.9 20.5 8.8C20.5 14.8 12 20.5 12 20.5Z" />
                    </svg>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Primary CTA Button */}
      <div className="mt-9 sm:mt-11 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={handleOpenClick}
          disabled={animStage !== 'idle'}
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-[#B44615] hover:bg-[#95370E] text-[#FAF5EF] font-serif-editorial text-lg tracking-wide shadow-[0_12px_28px_-8px_rgba(149,55,14,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44615]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#FBF6ED] whitespace-nowrap shrink-0 min-h-[48px]"
        >
          {ARCHIVE_CONFIG.welcomeButtonText}
        </button>

        <button
          type="button"
          onClick={() => triggerOpen('birthday')}
          disabled={animStage !== 'idle'}
          className="font-serif-editorial italic text-base text-[#5C3622] hover:text-[#2E1A0E] bg-[#FBF6ED]/78 backdrop-blur-[2px] rounded-md underline underline-offset-4 transition-colors cursor-pointer py-1.5 px-4"
        >
          Open “Celebrating your birthday” first →
        </button>
      </div>
    </main>
  );
};
