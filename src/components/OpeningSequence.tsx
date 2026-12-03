import React, { useEffect, useState } from 'react';
import type { LoveLetter } from '../data/letters';
import { BotanicalSprig, WaxSeal } from './BotanicalIllustrations';

type SequenceStage =
  | 'centering'
  | 'seal-breaking'
  | 'flap-opening'
  | 'sliding-out'
  | 'unfolding';

interface OpeningSequenceProps {
  letter: LoveLetter;
  onComplete: () => void;
  onSkip: () => void;
}

const BURST_HEARTS = [
  { tx: '-54px', ty: '-96px', rot: '-18deg', delay: '0ms', size: 15 },
  { tx: '48px', ty: '-104px', rot: '16deg', delay: '70ms', size: 14 },
  { tx: '-24px', ty: '-128px', rot: '-8deg', delay: '120ms', size: 18 },
  { tx: '26px', ty: '-122px', rot: '10deg', delay: '160ms', size: 16 },
  { tx: '-72px', ty: '-68px', rot: '-26deg', delay: '90ms', size: 12 },
  { tx: '68px', ty: '-74px', rot: '22deg', delay: '140ms', size: 12 },
];

export const OpeningSequence: React.FC<OpeningSequenceProps> = ({
  letter,
  onComplete,
  onSkip,
}) => {
  const [stage, setStage] = useState<SequenceStage>('centering');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const t = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];
    timers.push(window.setTimeout(() => setStage('seal-breaking'), 380));
    timers.push(window.setTimeout(() => setStage('flap-opening'), 960));
    timers.push(window.setTimeout(() => setStage('sliding-out'), 1660));
    timers.push(window.setTimeout(() => setStage('unfolding'), 2460));
    timers.push(window.setTimeout(onComplete, 3260));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [letter.id, onComplete]);

  const isSealGone =
    stage === 'flap-opening' || stage === 'sliding-out' || stage === 'unfolding';
  const isFlapOpen =
    stage === 'flap-opening' || stage === 'sliding-out' || stage === 'unfolding';
  const isPaperOut = stage === 'sliding-out' || stage === 'unfolding';
  const isUnfolding = stage === 'unfolding';

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-4 bg-[#2F1D0E]/28 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Opening ${letter.envelopeTitle}`}
    >
      {/* Warm sunlit glow behind the physical envelope */}
      <div
        className="pointer-events-none absolute w-[520px] h-[520px] rounded-full blur-3xl opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 249, 236, 0.94) 0%, rgba(244, 210, 140, 0.4) 45%, transparent 72%)',
        }}
      />

      {/* Status whisper */}
      <p
        className={`relative z-20 mb-8 font-serif-editorial italic text-lg sm:text-xl text-[#4A2B18] transition-opacity duration-500 ${
          isUnfolding ? 'opacity-0' : 'opacity-90'
        }`}
      >
        {stage === 'centering' && 'Holding your letter…'}
        {stage === 'seal-breaking' && 'Unsealing the heart…'}
        {stage === 'flap-opening' && 'Opening the envelope…'}
        {stage === 'sliding-out' && 'Drawing out the paper…'}
      </p>

      {/* 3D Physical Cream Ribbed Envelope + Sliding/Unfolding Paper Stage */}
      <div className="relative z-10 perspective-1200 w-[310px] sm:w-[440px] h-[220px] sm:h-[280px]">
        <div
          className="relative w-full h-full preserve-3d transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: isUnfolding
              ? 'translateY(96px) scale(0.92)'
              : isPaperOut
                ? 'translateY(48px) scale(0.97)'
                : stage === 'centering'
                  ? 'translateY(6px) scale(0.92)'
                  : 'translateY(0px) scale(1)',
            opacity: isUnfolding ? 0.18 : 1,
          }}
        >
          {/* 1. Cream Envelope Back Panel & Inner Lining */}
          <div
            className="absolute inset-0 rounded-[8px] border border-[#C9B69B] shadow-[0_24px_60px_-15px_rgba(78,52,20,0.34)] overflow-hidden"
            style={{ backgroundColor: letter.envelopeInnerColor }}
          >
            <div className="absolute inset-0 cream-ribbed-paper opacity-90" />
            <div className="absolute inset-0 paper-grain-overlay opacity-50" />
          </div>

          {/* 2. Folded Letter Sheet inside the envelope pocket */}
          <div
            className="absolute left-4 right-4 sm:left-6 sm:right-6 transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] preserve-3d"
            style={{
              top: '14px',
              height: '185px',
              zIndex: isPaperOut ? 28 : 12,
              transform: isUnfolding
                ? 'translateY(-190px) scale(1.08)'
                : isPaperOut
                  ? 'translateY(-165px) scale(1)'
                  : 'translateY(8px) scale(0.97)',
            }}
          >
            {/* Upper half of the folded letter */}
            <div className="relative w-full h-full rounded-t-[4px] letter-paper-surface border border-[#D4BEB2]/70 px-5 sm:px-7 pt-5 pb-4 shadow-md overflow-hidden">
              <div className="absolute inset-0 paper-grain-overlay opacity-70 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between border-b border-[#D8C4B9]/60 pb-2.5">
                <span className="font-serif-editorial italic text-xs text-[#7D6364]">
                  {letter.writtenDate}
                </span>
                <BotanicalSprig motif={letter.motif} className="scale-75 origin-right -my-2" />
              </div>
              <div className="relative z-10 mt-3">
                <p className="font-handwriting text-xl sm:text-2xl text-[#B44615]">
                  {letter.salutation}
                </p>
                <p className="mt-1.5 font-handwriting text-lg sm:text-xl text-[#3E2E30]/90 line-clamp-3 leading-relaxed">
                  {letter.paragraphs[0]}
                </p>
              </div>
              {/* Fold crease shadow along bottom hinge */}
              <div className="absolute bottom-0 left-0 right-0 h-5 paper-fold-crease pointer-events-none" />
            </div>

            {/* Lower folded half that unfolds downward in 3D */}
            <div
              className="w-full h-[180px] rounded-b-[4px] letter-paper-surface border-x border-b border-[#D4BEB2]/70 px-5 sm:px-7 py-4 origin-top transition-transform duration-[760ms] ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden"
              style={{
                transform: isUnfolding ? 'rotateX(0deg)' : 'rotateX(172deg)',
                backfaceVisibility: 'hidden',
                opacity: isPaperOut ? 1 : 0,
                boxShadow: isUnfolding
                  ? '0 22px 42px -12px rgba(68, 28, 35, 0.25)'
                  : 'none',
              }}
            >
              <div className="absolute inset-0 paper-grain-overlay opacity-70 pointer-events-none" />
              <div className="relative z-10 space-y-2 opacity-85">
                <p className="font-handwriting text-lg sm:text-xl text-[#3E2E30] line-clamp-3 leading-relaxed">
                  {letter.paragraphs[1] ?? letter.paragraphs[0]}
                </p>
                <div className="pt-2 text-right">
                  <p className="font-handwriting text-xl text-[#B44615]">
                    {letter.signature}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Cream Envelope Curved Front Pocket */}
          <div
            className="absolute inset-0 z-20 pointer-events-none rounded-[8px] overflow-hidden"
            style={{
              boxShadow: 'inset 0 -2px 10px rgba(92, 68, 42, 0.08)',
            }}
          >
            <svg
              viewBox="0 0 440 280"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M0 0 L0 280 C88 256, 162 198, 198 134 C138 106, 62 60, 0 0 Z"
                fill={letter.envelopeColor}
                stroke="#C9B69B"
                strokeWidth="1.1"
              />
              <path
                d="M440 0 L440 280 C352 256, 278 198, 242 134 C302 106, 378 60, 440 0 Z"
                fill={letter.envelopeColor}
                stroke="#C9B69B"
                strokeWidth="1.1"
              />
              <path
                d="M0 280 C96 254, 168 192, 220 126 C272 192, 344 254, 440 280 Z"
                fill={letter.envelopeFlapColor}
                stroke="#C4AF92"
                strokeWidth="1.2"
              />
            </svg>
            <div className="absolute inset-0 cream-ribbed-paper opacity-65" />
            <div className="absolute bottom-3.5 left-0 right-0 text-center px-6">
              <span className="font-handwriting text-lg sm:text-xl text-[#5B422E]">
                {letter.envelopeTitle}
              </span>
            </div>
          </div>

          {/* 4. 3D Curved Top Flap */}
          <div
            className="absolute top-0 left-0 right-0 h-[162px] sm:h-[196px] origin-top preserve-3d transition-transform duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
            style={{
              zIndex: isFlapOpen ? 5 : 30,
              transform: isFlapOpen ? 'rotateX(176deg)' : 'rotateX(0deg)',
            }}
          >
            <svg
              viewBox="0 0 440 196"
              preserveAspectRatio="none"
              className="w-full h-full backface-hidden drop-shadow-[0_4px_10px_rgba(92,68,42,0.12)]"
            >
              <path
                d="M2 0 C82 98, 168 152, 220 158 C272 152, 358 98, 438 0 Z"
                fill={letter.envelopeFlapColor}
                stroke="#C3AE92"
                strokeWidth="1.2"
              />
            </svg>
            <svg
              viewBox="0 0 440 196"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full backface-hidden"
              style={{ transform: 'rotateX(180deg)' }}
            >
              <path
                d="M2 0 C82 98, 168 152, 220 158 C272 152, 358 98, 438 0 Z"
                fill={letter.envelopeInnerColor}
                stroke="#C3AE92"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* 5. Terracotta Textured Heart Seal & Breaking Heart Burst */}
          {!isSealGone && (
            <div
              className={`absolute left-1/2 top-[54%] z-40 pointer-events-none ${
                stage === 'seal-breaking'
                  ? 'animate-seal-break'
                  : '-translate-x-1/2 -translate-y-1/2'
              }`}
            >
              <WaxSeal color={letter.waxSealColor} size={62} />
            </div>
          )}

          {/* Tiny floating heart burst when seal breaks */}
          {(stage === 'seal-breaking' || stage === 'flap-opening') && (
            <div className="absolute left-1/2 top-[48%] z-50 pointer-events-none">
              {BURST_HEARTS.map((h, i) => (
                <div
                  key={i}
                  className="absolute animate-burst-heart"
                  style={
                    {
                      '--tx': h.tx,
                      '--ty': h.ty,
                      '--rot': h.rot,
                      animationDelay: h.delay,
                    } as React.CSSProperties
                  }
                >
                  <svg
                    width={h.size}
                    height={h.size}
                    viewBox="0 0 24 24"
                    fill="#C8521B"
                  >
                    <path d="M12 20.5C12 20.5 3.5 14.8 3.5 8.8C3.5 5.9 5.8 3.8 8.4 3.8C10.1 3.8 11.4 4.7 12 5.9C12.6 4.7 13.9 3.8 15.6 3.8C18.2 3.8 20.5 5.9 20.5 8.8C20.5 14.8 12 20.5 12 20.5Z" />
                  </svg>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quiet skip affordance */}
      <button
        type="button"
        onClick={onSkip}
        className="relative z-20 mt-20 text-sm font-serif-editorial italic text-[#5C3B24] hover:text-[#3A2215] underline underline-offset-4 transition-colors cursor-pointer py-2 px-4"
      >
        Read letter now
      </button>
    </div>
  );
};
