import { useCallback, useState } from 'react';
import { AmbientAtmosphere } from './components/AmbientAtmosphere';
import { SunflowerCornerFrame } from './components/BotanicalIllustrations';
import { EnvelopeCard } from './components/EnvelopeCard';
import { FinalScreen } from './components/FinalScreen';
import { LetterPaper } from './components/LetterPaper';
import { OpeningSequence } from './components/OpeningSequence';
import { PasswordGate } from './components/PasswordGate';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ARCHIVE_CONFIG, LOVE_LETTERS, type LoveLetter } from './data/letters';

type AppView = 'welcome' | 'collection' | 'reading' | 'final';

const ARCHIVE_PASSCODE = 'ILoveYouChristian';
const UNLOCK_STORAGE_KEY = 'letters_archive_unlocked_v1';

export function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.sessionStorage.getItem(UNLOCK_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [view, setView] = useState<AppView>('welcome');
  const [activeLetterIndex, setActiveLetterIndex] = useState<number>(0);
  const [openingLetter, setOpeningLetter] = useState<LoveLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<Set<string>>(() => new Set());
  const [pageDirection, setPageDirection] = useState<'next' | 'prev' | 'initial'>('initial');

  const handleUnlock = () => {
    try {
      window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setIsUnlocked(true);
  };

  const markLetterOpened = useCallback((letterId: string) => {
    setOpenedIds((prev) => {
      if (prev.has(letterId)) return prev;
      const next = new Set(prev);
      next.add(letterId);
      return next;
    });
  }, []);

  const handleSelectEnvelope = (index: number) => {
    const letter = LOVE_LETTERS[index];
    setActiveLetterIndex(index);
    setPageDirection('initial');
    setOpeningLetter(letter);
  };

  const handleOpeningComplete = useCallback(() => {
    if (openingLetter) {
      markLetterOpened(openingLetter.id);
    }
    setOpeningLetter(null);
    setView('reading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [markLetterOpened, openingLetter]);

  const handlePreviousLetter = () => {
    if (activeLetterIndex <= 0) return;
    const prevIdx = activeLetterIndex - 1;
    setPageDirection('prev');
    setActiveLetterIndex(prevIdx);
    markLetterOpened(LOVE_LETTERS[prevIdx].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextLetter = () => {
    if (activeLetterIndex >= LOVE_LETTERS.length - 1) {
      setView('final');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const nextIdx = activeLetterIndex + 1;
    setPageDirection('next');
    setActiveLetterIndex(nextIdx);
    markLetterOpened(LOVE_LETTERS[nextIdx].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToEnvelopes = () => {
    setOpeningLetter(null);
    setView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayOpening = () => {
    setOpeningLetter(LOVE_LETTERS[activeLetterIndex]);
  };

  const handleReadAgainFromFinal = () => {
    setPageDirection('initial');
    setActiveLetterIndex(0);
    setOpeningLetter(LOVE_LETTERS[0]);
  };

  const activeLetter = LOVE_LETTERS[activeLetterIndex];
  const openedCount = openedIds.size;

  return (
    <div className="relative min-h-screen bg-romantic-canvas text-[#2E2324] selection:bg-[#E7C6C4] selection:text-[#3D161D]">
      <AmbientAtmosphere intensity={view === 'final' ? 'celebration' : 'gentle'} />

      {!isUnlocked ? (
        <PasswordGate expectedPassword={ARCHIVE_PASSCODE} onUnlock={handleUnlock} />
      ) : (
        <>
          {/* Quiet Header Bar */}
          <header className="relative z-20 bg-[#FBF6ED]/65 backdrop-blur-[3px] border-b border-[#D7C4AC]/45">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-6">
              <button
                type="button"
                onClick={() => setView(view === 'welcome' ? 'welcome' : 'collection')}
                className="font-serif-editorial text-lg sm:text-xl font-semibold tracking-tight text-[#B44615] hover:text-[#87320D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Letters for You
              </button>

              <div className="flex items-center gap-5 shrink-0">
                {view !== 'welcome' && (
                  <span className="font-serif-editorial text-sm tracking-wide text-[#5C4131] tabular-nums whitespace-nowrap">
                    {openedCount} of {LOVE_LETTERS.length} letters opened
                  </span>
                )}
              </div>
            </div>
          </header>

          {/* Welcome Screen */}
          {view === 'welcome' && (
            <WelcomeScreen
              onEnterArchive={() => setView('collection')}
          onOpenBirthdayLetter={() => {
            setView('collection');
            handleSelectEnvelope(0);
          }}
        />
      )}

      {/* Main Envelope Collection */}
      {view === 'collection' && (
        <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-20 animate-soft-fade">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs tracking-[0.22em] uppercase text-[#7E5A3E] tabular-nums mb-3">
              {openedCount} of {LOVE_LETTERS.length} letters opened
            </p>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-semibold text-[#2E2018] text-balance">
              {ARCHIVE_CONFIG.collectionHeading}
            </h1>
            <p className="mt-3 font-serif-editorial italic text-lg sm:text-xl text-[#634838] leading-relaxed">
              {ARCHIVE_CONFIG.collectionSubheading}
            </p>
          </div>

          {/* Featured Letter 01: Celebrating your birthday with Sunflower Frame corners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
            {LOVE_LETTERS.map((letter, idx) => (
              <div
                key={letter.id}
                className={
                  idx === 0
                    ? 'relative md:col-span-2 md:max-w-[590px] md:mx-auto w-full p-3 sm:p-4'
                    : ''
                }
              >
                {idx === 0 && (
                  <>
                    <div
                      className="pointer-events-none absolute inset-0 rounded-[10px] overflow-hidden border border-[#C79B44]/55 shadow-[0_18px_40px_-16px_rgba(78,52,20,0.28)]"
                      aria-hidden="true"
                    >
                      <img
                        src="/assets/aistudio/IMG_5815_eb04c859.jpeg"
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-90"
                      />
                      <div className="absolute inset-0 bg-[#2E1B0B]/10" />
                    </div>
                    <SunflowerCornerFrame
                      size={88}
                      className="pointer-events-none absolute -top-4 -left-4 z-20 hidden sm:block opacity-95"
                    />
                    <SunflowerCornerFrame
                      size={88}
                      className="pointer-events-none absolute -bottom-4 -right-4 z-20 rotate-180 hidden sm:block opacity-95"
                    />
                  </>
                )}
                <div className={idx === 0 ? 'relative z-10' : ''}>
                  <EnvelopeCard
                    letter={letter}
                    featured={idx === 0}
                    isOpened={openedIds.has(letter.id)}
                    onClick={() => handleSelectEnvelope(idx)}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Link to Final Note once all letters have been opened */}
          {openedCount === LOVE_LETTERS.length && (
            <div className="mt-14 text-center animate-soft-fade">
              <div className="w-16 h-px bg-[#D2B6AA] mx-auto mb-6" aria-hidden="true" />
              <p className="font-serif-editorial italic text-lg text-[#634838] mb-4">
                You have opened every letter in this keepsake.
              </p>
              <button
                type="button"
                onClick={() => setView('final')}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-[#B44615] hover:bg-[#95370E] text-[#FAF5EF] font-serif-editorial text-base font-medium shadow-[0_8px_20px_-6px_rgba(149,55,14,0.42)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Read Final Keepsake Note
              </button>
            </div>
          )}
        </main>
      )}

      {/* Open Handwritten Letter View */}
      {view === 'reading' && activeLetter && (
        <main className="relative z-10">
          <LetterPaper
            letter={activeLetter}
            totalLetters={LOVE_LETTERS.length}
            transitionDirection={pageDirection}
            onPrevious={handlePreviousLetter}
            onNext={handleNextLetter}
            onBackToEnvelopes={handleBackToEnvelopes}
            onReplayOpening={handleReplayOpening}
          />
        </main>
      )}

      {/* Final Screen */}
      {view === 'final' && (
        <main className="relative z-10">
          <FinalScreen
            openedCount={openedCount}
            totalLetters={LOVE_LETTERS.length}
            onReadAgain={handleReadAgainFromFinal}
            onBackToEnvelopes={handleBackToEnvelopes}
          />
        </main>
      )}

          {/* Physical Envelope Opening Sequence Overlay */}
          {openingLetter && (
            <OpeningSequence
              letter={openingLetter}
              onComplete={handleOpeningComplete}
              onSkip={handleOpeningComplete}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
