import React from 'react';

interface AmbientAtmosphereProps {
  intensity?: 'gentle' | 'celebration';
}

const PETALS = [
  { left: '6%', duration: '19s', delay: '0s', size: 15, color: '#F0C24B' },
  { left: '16%', duration: '23s', delay: '4s', size: 14, color: '#E8B339' },
  { left: '29%', duration: '20s', delay: '8s', size: 15, color: '#F3CA62' },
  { left: '44%', duration: '25s', delay: '2s', size: 13, color: '#E2A42B' },
  { left: '61%', duration: '21s', delay: '6s', size: 16, color: '#F0C24B' },
  { left: '74%', duration: '24s', delay: '10s', size: 14, color: '#E8B339' },
  { left: '86%', duration: '18s', delay: '3s', size: 15, color: '#F3CA62' },
  { left: '93%', duration: '22s', delay: '12s', size: 13, color: '#E2A42B' },
];

const FLOATING_HEARTS = [
  { left: '9%', duration: '17s', delay: '1s', size: 11 },
  { left: '23%', duration: '21s', delay: '6s', size: 9 },
  { left: '38%', duration: '18s', delay: '11s', size: 10 },
  { left: '54%', duration: '22s', delay: '3s', size: 12 },
  { left: '71%', duration: '19s', delay: '8s', size: 9 },
  { left: '88%', duration: '20s', delay: '4s', size: 11 },
];

const SPARKLES = [
  { top: '14%', left: '12%', duration: '4.4s', delay: '0.2s', size: 10 },
  { top: '24%', left: '84%', duration: '5.1s', delay: '1.4s', size: 12 },
  { top: '48%', left: '7%', duration: '4.8s', delay: '2.1s', size: 9 },
  { top: '66%', left: '91%', duration: '5.6s', delay: '0.9s', size: 11 },
  { top: '81%', left: '18%', duration: '4.2s', delay: '1.8s', size: 10 },
  { top: '34%', left: '76%', duration: '5.3s', delay: '2.7s', size: 8 },
  { top: '76%', left: '78%', duration: '4.9s', delay: '0.5s', size: 9 },
];

export const AmbientAtmosphere: React.FC<AmbientAtmosphereProps> = ({
  intensity = 'gentle',
}) => {
  const petalOpacity = intensity === 'celebration' ? 'opacity-65' : 'opacity-45';
  const heartOpacity = intensity === 'celebration' ? 'opacity-48' : 'opacity-28';

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Full-screen slightly blurred sunflower bouquet background */}
      <div className="absolute inset-0">
        <img
          src="/assets/aistudio/IMG_5816_9d8fc7ae.jpeg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center blur-[3px] scale-[1.04]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 76% 68% at 50% 30%, rgba(251, 246, 237, 0.74) 0%, rgba(251, 246, 237, 0.55) 58%, rgba(245, 234, 214, 0.46) 100%)',
          }}
        />
      </div>

      {/* Subtle paper grain across entire canvas */}
      <div className="absolute inset-0 paper-grain-overlay opacity-45 mix-blend-multiply" />

      {/* Drifting golden sunflower petals */}
      {PETALS.map((petal, idx) => (
        <div
          key={`petal-${idx}`}
          className={`absolute -top-10 animate-float-petal ${petalOpacity}`}
          style={
            {
              left: petal.left,
              '--duration': petal.duration,
              '--delay': petal.delay,
            } as React.CSSProperties
          }
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 24 30"
            fill="none"
          >
            <path
              d="M12 2C15.8 6 18.5 12 17.8 18.5C17.2 24 14 27.5 12 27.5C10 27.5 6.8 24 6.2 18.5C5.5 12 8.2 6 12 2Z"
              fill={petal.color}
              fillOpacity="0.65"
            />
          </svg>
        </div>
      ))}

      {/* Rising tiny terracotta-rose hearts */}
      {FLOATING_HEARTS.map((heart, idx) => (
        <div
          key={`heart-${idx}`}
          className={`absolute -bottom-8 animate-float-heart ${heartOpacity}`}
          style={
            {
              left: heart.left,
              '--duration': heart.duration,
              '--delay': heart.delay,
            } as React.CSSProperties
          }
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill="#C8521B"
            fillOpacity="0.45"
          >
            <path d="M12 20.5C12 20.5 3.5 14.8 3.5 8.8C3.5 5.9 5.8 3.8 8.4 3.8C10.1 3.8 11.4 4.7 12 5.9C12.6 4.7 13.9 3.8 15.6 3.8C18.2 3.8 20.5 5.9 20.5 8.8C20.5 14.8 12 20.5 12 20.5Z" />
          </svg>
        </div>
      ))}

      {/* Delicate warm sparkles */}
      {SPARKLES.map((sp, idx) => (
        <div
          key={`sparkle-${idx}`}
          className="absolute animate-twinkle"
          style={
            {
              top: sp.top,
              left: sp.left,
              '--duration': sp.duration,
              '--delay': sp.delay,
            } as React.CSSProperties
          }
        >
          <svg width={sp.size} height={sp.size} viewBox="0 0 20 20" fill="none">
            <path
              d="M10 1L11.4 8.6L19 10L11.4 11.4L10 19L8.6 11.4L1 10L8.6 8.6L10 1Z"
              fill="#D49A2A"
              fillOpacity="0.52"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};
