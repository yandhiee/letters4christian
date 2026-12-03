import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { ARCHIVE_CONFIG } from '../data/letters';
import { SunflowerCornerFrame, WaxSeal } from './BotanicalIllustrations';

interface PasswordGateProps {
  expectedPassword: string;
  onUnlock: () => void;
}

export const PasswordGate: React.FC<PasswordGateProps> = ({
  expectedPassword,
  onUnlock,
}) => {
  const [input, setInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [unlocking, setUnlocking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (unlocking) return;

    if (input.trim() === expectedPassword) {
      setError('');
      setUnlocking(true);
      window.setTimeout(() => {
        onUnlock();
      }, 450);
    } else {
      setError('That password is not quite right. Please check your spelling and try again.');
    }
  };

  return (
    <main
      className={`relative z-10 min-h-screen flex items-center justify-center px-5 py-10 transition-all duration-500 ${
        unlocking ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative w-full max-w-[480px] p-3 sm:p-4 rounded-[8px] shadow-[0_24px_56px_-18px_rgba(78,52,20,0.34)] animate-soft-fade">
        {/* Sunflower photo frame mat */}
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
          <div className="absolute inset-0 bg-[#2E1B0B]/14" />
        </div>

        <SunflowerCornerFrame
          size={86}
          className="pointer-events-none absolute -top-5 -left-5 z-20 hidden sm:block opacity-95"
        />
        <SunflowerCornerFrame
          size={86}
          className="pointer-events-none absolute -bottom-5 -right-5 z-20 rotate-180 hidden sm:block opacity-95"
        />

        <div className="relative z-10 letter-paper-surface deckled-paper-edge px-7 py-10 sm:px-10 sm:py-12 rounded-[3px] text-center">
          <div className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-75" />
          <div
            className="pointer-events-none absolute inset-3.5 border border-[#C9A255]/35 rounded-[2px]"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              <WaxSeal color="#C8521B" size={58} broken={unlocking} />
            </div>

            <p className="font-handwriting text-2xl text-[#B44615]">
              {ARCHIVE_CONFIG.welcomeEnvelopeTo}
            </p>
            <h1 className="mt-1 font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#2E2018] text-balance">
              These Letters Are Sealed
            </h1>
            <p className="mt-2.5 font-serif-editorial italic text-lg text-[#684E3C] leading-relaxed">
              Enter the password to open your archive.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4 text-left" noValidate>
              <div>
                <label
                  htmlFor="archive-password"
                  className="block text-xs tracking-[0.16em] uppercase text-[#7A5E49] font-semibold mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="archive-password"
                    type={showPassword ? 'text' : 'password'}
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter password"
                    autoFocus
                    autoComplete="off"
                    className={`w-full rounded-md bg-[#FCF9F3] border px-4 py-3 pr-11 text-base font-serif-editorial text-[#2E2018] placeholder:text-[#9E8875] focus:outline-none focus:ring-2 transition-colors min-h-[46px] ${
                      error
                        ? 'border-[#B44615] focus:ring-[#B44615]/35'
                        : 'border-[#D2BFA6] focus:border-[#B44615] focus:ring-[#B44615]/25'
                    }`}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? 'password-error' : undefined}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#7A5E49] hover:text-[#2E2018] transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44615]/50"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {error && (
                  <p
                    id="password-error"
                    role="alert"
                    className="mt-2 font-serif-editorial text-sm text-[#A6340C]"
                  >
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={unlocking}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#B44615] hover:bg-[#95370E] text-[#FAF5EF] font-serif-editorial text-lg tracking-wide shadow-[0_10px_24px_-8px_rgba(149,55,14,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B44615]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF7EE] min-h-[48px]"
              >
                <Lock className="w-4 h-4" />
                <span>{unlocking ? 'Unlocking…' : 'Unlock Letters'}</span>
              </button>
            </form>

            <p className="mt-6 font-handwriting text-xl text-[#6A4A36]">
              {ARCHIVE_CONFIG.welcomeEnvelopeFrom}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
