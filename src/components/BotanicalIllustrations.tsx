import React from 'react';
import type { BotanicalMotif } from '../data/letters';

interface WaxSealProps {
  color?: string;
  size?: number;
  className?: string;
  broken?: boolean;
}

export const WaxSeal: React.FC<WaxSealProps> = ({
  color = '#C8521B',
  size = 54,
  className = '',
  broken = false,
}) => {
  const gradId = `terracottaHeart-${color.replace('#', '')}`;
  const ribPatternId = `heartRib-${color.replace('#', '')}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 84 80"
        fill="none"
        className="drop-shadow-[0_3px_6px_rgba(78,38,14,0.28)]"
      >
        <defs>
          <linearGradient id={gradId} x1="20%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stopColor="#DC6426" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#9E390D" />
          </linearGradient>
          <pattern
            id={ribPatternId}
            width="3.2"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="10"
              stroke="#7A2A08"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <line
              x1="2.4"
              y1="0"
              x2="2.4"
              y2="10"
              stroke="#F49A5E"
              strokeOpacity="0.16"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        {/* Burnt-orange textured heart clasp matching IMG_5817_5d6591f2.jpeg */}
        <path
          d="M42 73C40.4 73 35.1 69.1 26.8 61.4C15.9 51.3 8.8 40.8 8.8 28.4C8.8 16.9 17.8 8.2 28.8 8.2C34.9 8.2 39.6 11 42 14.9C44.4 11 49.1 8.2 55.2 8.2C66.2 8.2 75.2 16.9 75.2 28.4C75.2 40.8 68.1 51.3 57.2 61.4C48.9 69.1 43.6 73 42 73Z"
          fill={`url(#${gradId})`}
          stroke="#8D320B"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />

        {/* Vertical laid-paper / fabric rib texture across the heart */}
        <path
          d="M42 73C40.4 73 35.1 69.1 26.8 61.4C15.9 51.3 8.8 40.8 8.8 28.4C8.8 16.9 17.8 8.2 28.8 8.2C34.9 8.2 39.6 11 42 14.9C44.4 11 49.1 8.2 55.2 8.2C66.2 8.2 75.2 16.9 75.2 28.4C75.2 40.8 68.1 51.3 57.2 61.4C48.9 69.1 43.6 73 42 73Z"
          fill={`url(#${ribPatternId})`}
        />

        {/* Soft top-edge highlight */}
        <path
          d="M15.5 23.5C16.8 16.8 22.3 12 28.9 11.9"
          stroke="#FFD2B3"
          strokeOpacity="0.32"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Subtle fracture crack when opened */}
        {broken && (
          <path
            d="M32 18L41 35L37 45L48 61"
            stroke="#FAF5EF"
            strokeOpacity="0.78"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
};

export const SunflowerCornerFrame: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 116, className = '' }) => {
  const mainPetals = Array.from({ length: 18 }, (_, i) => i * 20);
  const miniPetals = Array.from({ length: 14 }, (_, i) => i * (360 / 14));

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 130 130"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate corner stems */}
      <path
        d="M14 114 C16 74, 24 44, 42 28 C58 14, 84 14, 118 14"
        stroke="#4B5D32"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Deep green sunflower leaves matching IMG_5815_eb04c859.jpeg */}
      <path
        d="M22 86 C10 78, 8 64, 16 58 C24 64, 26 76, 22 86 Z"
        fill="#536835"
        fillOpacity="0.52"
        stroke="#3E5026"
        strokeOpacity="0.62"
        strokeWidth="1"
      />
      <path
        d="M68 18 C74 8, 88 6, 94 14 C88 22, 76 24, 68 18 Z"
        fill="#536835"
        fillOpacity="0.5"
        stroke="#3E5026"
        strokeOpacity="0.62"
        strokeWidth="1"
      />
      <path
        d="M44 42 C54 34, 66 36, 70 46 C60 52, 48 50, 44 42 Z"
        fill="#536835"
        fillOpacity="0.46"
        stroke="#3E5026"
        strokeOpacity="0.58"
        strokeWidth="1"
      />

      {/* Primary lush golden sunflower */}
      <g transform="translate(34 34)">
        {mainPetals.map((deg) => (
          <path
            key={deg}
            d="M0 -9 C3.8 -16, 4.2 -26, 0 -31 C-4.2 -26, -3.8 -16, 0 -9 Z"
            transform={`rotate(${deg})`}
            fill="#F4BA2B"
            fillOpacity="0.88"
            stroke="#C78614"
            strokeOpacity="0.55"
            strokeWidth="0.65"
          />
        ))}
        <circle cx="0" cy="0" r="10.5" fill="#3B2012" />
        <circle cx="0" cy="0" r="6.8" fill="#28140A" />
        <circle cx="-2.2" cy="-2.2" r="1.1" fill="#A67438" fillOpacity="0.55" />
        <circle cx="2.3" cy="-1.6" r="1.1" fill="#A67438" fillOpacity="0.55" />
        <circle cx="0" cy="2.5" r="1.1" fill="#A67438" fillOpacity="0.55" />
      </g>

      {/* Secondary sunflower along top border */}
      <g transform="translate(82 19)">
        {miniPetals.map((deg) => (
          <path
            key={deg}
            d="M0 -5.5 C2.3 -10, 2.5 -15, 0 -18.5 C-2.5 -15, -2.3 -10, 0 -5.5 Z"
            transform={`rotate(${deg})`}
            fill="#F5C43D"
            fillOpacity="0.86"
            stroke="#C78614"
            strokeOpacity="0.5"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#3B2012" />
      </g>

      {/* Secondary sunflower along left border */}
      <g transform="translate(19 82)">
        {miniPetals.map((deg) => (
          <path
            key={deg}
            d="M0 -5.5 C2.3 -10, 2.5 -15, 0 -18.5 C-2.5 -15, -2.3 -10, 0 -5.5 Z"
            transform={`rotate(${deg})`}
            fill="#F5C43D"
            fillOpacity="0.86"
            stroke="#C78614"
            strokeOpacity="0.5"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#3B2012" />
      </g>
    </svg>
  );
};

export const VintagePostmark: React.FC<{
  location: string;
  dateCode: string;
  className?: string;
}> = ({ location, dateCode, className = '' }) => {
  return (
    <svg
      width="96"
      height="52"
      viewBox="0 0 110 60"
      fill="none"
      className={`text-[#7D575A] opacity-55 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="30" cy="30" r="24" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 1.5" />
      <circle cx="30" cy="30" r="17" stroke="currentColor" strokeWidth="0.8" />
      <text
        x="30"
        y="25"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6.2"
        letterSpacing="1.2"
        fontFamily="Cormorant Garamond, serif"
        fontWeight="600"
      >
        {location}
      </text>
      <text
        x="30"
        y="37"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6.5"
        letterSpacing="1"
        fontFamily="Cormorant Garamond, serif"
      >
        {dateCode}
      </text>
      {/* Cancellation wavy lines */}
      <path
        d="M52 21C59 18 66 24 73 21C80 18 87 24 94 21C99 19 103 21 106 22"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M54 30C61 27 68 33 75 30C82 27 89 33 96 30C101 28 104 30 107 31"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M52 39C59 36 66 42 73 39C80 36 87 42 94 39C99 37 103 39 106 40"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const PostageStamp: React.FC<{ label?: string; className?: string }> = ({
  label = 'LOVE',
  className = '',
}) => {
  return (
    <div
      className={`relative select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg width="46" height="54" viewBox="0 0 54 64" fill="none">
        {/* Scalloped stamp edge */}
        <path
          d="M4 4 H50 V60 H4 Z"
          fill="#FCF7EE"
          stroke="#9E7375"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <rect
          x="8"
          y="8"
          width="38"
          height="48"
          fill="#F5E5E2"
          stroke="#8B4A54"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
        {/* Delicate pressed rose emblem inside stamp */}
        <path
          d="M27 36C27 36 18.5 30.2 18.5 24.4C18.5 21.5 20.8 19.3 23.4 19.3C25.1 19.3 26.4 20.2 27 21.4C27.6 20.2 28.9 19.3 30.6 19.3C33.2 19.3 35.5 21.5 35.5 24.4C35.5 30.2 27 36 27 36Z"
          fill="#8E3A47"
          fillOpacity="0.72"
        />
        <text
          x="27"
          y="49"
          textAnchor="middle"
          fill="#6E3B42"
          fontSize="5.8"
          letterSpacing="1.1"
          fontFamily="Cormorant Garamond, serif"
          fontWeight="600"
        >
          {label.split('·')[0].trim().toUpperCase()}
        </text>
      </svg>
    </div>
  );
};

export const SunflowerDecoration: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 180, className = '' }) => {
  const petalAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerAngles = Array.from({ length: 12 }, (_, i) => i * 30 + 11);

  return (
    <svg
      width={size}
      height={size * 1.35}
      viewBox="0 0 180 245"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Curving botanical stem */}
      <path
        d="M90 92 C92 135, 86 185, 92 238"
        stroke="#6B7857"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      {/* Left leaf */}
      <path
        d="M89 156 C66 140, 42 142, 34 156 C46 168, 70 168, 89 156 Z"
        fill="#8E9D76"
        fillOpacity="0.34"
        stroke="#6B7857"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M86 156 C68 153, 54 154, 42 156"
        stroke="#6B7857"
        strokeOpacity="0.4"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Right leaf */}
      <path
        d="M90 184 C112 168, 136 170, 144 185 C132 197, 108 197, 90 184 Z"
        fill="#8E9D76"
        fillOpacity="0.3"
        stroke="#6B7857"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M93 184 C110 181, 124 182, 136 184"
        stroke="#6B7857"
        strokeOpacity="0.4"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Outer golden-ochre petals */}
      <g transform="translate(90 82)">
        {petalAngles.map((deg) => (
          <path
            key={`outer-${deg}`}
            d="M0 -18 C6 -34, 8 -54, 0 -66 C-8 -54, -6 -34, 0 -18 Z"
            transform={`rotate(${deg})`}
            fill="#E3B34C"
            fillOpacity="0.56"
            stroke="#B68027"
            strokeOpacity="0.42"
            strokeWidth="0.9"
          />
        ))}

        {/* Inner warmer amber petals */}
        {innerAngles.map((deg) => (
          <path
            key={`inner-${deg}`}
            d="M0 -16 C5 -28, 6 -44, 0 -53 C-6 -44, -5 -28, 0 -16 Z"
            transform={`rotate(${deg})`}
            fill="#D89B35"
            fillOpacity="0.48"
            stroke="#9E6B1E"
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
        ))}

        {/* Textured seed center */}
        <circle
          cx="0"
          cy="0"
          r="21"
          fill="#63402B"
          fillOpacity="0.62"
          stroke="#4B2F1E"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <circle
          cx="0"
          cy="0"
          r="15"
          fill="#4E3120"
          fillOpacity="0.45"
        />
        {[
          [-6, -6], [0, -8], [6, -6],
          [-8, 0], [0, 0], [8, 0],
          [-6, 6], [0, 8], [6, 6],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="1.4"
            fill="#D2A257"
            fillOpacity="0.55"
          />
        ))}
      </g>
    </svg>
  );
};

export const BotanicalSprig: React.FC<{ motif: BotanicalMotif; className?: string }> = ({
  motif,
  className = '',
}) => {
  switch (motif) {
    case 'sunflower': {
      const petals = Array.from({ length: 12 }, (_, i) => i * 30);
      return (
        <svg
          width="68"
          height="50"
          viewBox="0 0 80 58"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 46 C26 42, 40 34, 54 22"
            stroke="#6C7A58"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M29 38 C24 31, 18 30, 14 33 C19 37, 24 38, 29 38 Z"
            fill="#8D9B74"
            fillOpacity="0.4"
            stroke="#6C7A58"
            strokeWidth="0.85"
          />
          <g transform="translate(56 21)">
            {petals.map((deg) => (
              <path
                key={deg}
                d="M0 -6 C2.5 -11, 2.5 -16, 0 -19 C-2.5 -16, -2.5 -11, 0 -6 Z"
                transform={`rotate(${deg})`}
                fill="#E3B34C"
                fillOpacity="0.72"
                stroke="#B37C24"
                strokeOpacity="0.5"
                strokeWidth="0.6"
              />
            ))}
            <circle cx="0" cy="0" r="6.5" fill="#63402B" fillOpacity="0.82" />
            <circle cx="0" cy="0" r="3.5" fill="#4B2F1E" fillOpacity="0.6" />
          </g>
        </svg>
      );
    }
    case 'rose':
      return (
        <svg
          width="68"
          height="46"
          viewBox="0 0 80 54"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 42C24 38 38 30 56 18"
            stroke="#6C7A62"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M28 34C24 27 18 26 14 28C18 32 23 34 28 34Z"
            fill="#8D9B7E"
            fillOpacity="0.35"
            stroke="#6C7A62"
            strokeWidth="0.9"
          />
          <path
            d="M40 27C44 33 50 34 55 31C50 27 45 26 40 27Z"
            fill="#8D9B7E"
            fillOpacity="0.35"
            stroke="#6C7A62"
            strokeWidth="0.9"
          />
          {/* Rosebud */}
          <path
            d="M54 19C54 12 60 7 66 9C71 11 71 19 64 23C59 25.5 54 23 54 19Z"
            fill="#C97B84"
            fillOpacity="0.45"
            stroke="#8B3A47"
            strokeWidth="1"
          />
          <path
            d="M58 17C59 13 64 12 65 16C66 19 61 21 58 19"
            stroke="#8B3A47"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'forgetmenot':
      return (
        <svg
          width="68"
          height="46"
          viewBox="0 0 80 54"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M14 44C26 37 41 29 60 15"
            stroke="#6F7D69"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="42" cy="23" r="4.2" fill="#E3B5BA" fillOpacity="0.55" stroke="#9B5661" strokeWidth="0.8" />
          <circle cx="42" cy="23" r="1.4" fill="#D5A664" />
          <circle cx="54" cy="18" r="4.8" fill="#E3B5BA" fillOpacity="0.65" stroke="#9B5661" strokeWidth="0.8" />
          <circle cx="54" cy="18" r="1.5" fill="#D5A664" />
          <circle cx="62" cy="25" r="3.8" fill="#E3B5BA" fillOpacity="0.5" stroke="#9B5661" strokeWidth="0.8" />
          <circle cx="62" cy="25" r="1.2" fill="#D5A664" />
        </svg>
      );
    case 'camellia':
      return (
        <svg
          width="68"
          height="46"
          viewBox="0 0 80 54"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path d="M14 38C28 36 42 30 54 22" stroke="#687660" strokeWidth="1.2" strokeLinecap="round" />
          <path
            d="M32 32C28 24 22 22 18 25C22 30 27 32 32 32Z"
            fill="#8D9B7E"
            fillOpacity="0.35"
            stroke="#687660"
            strokeWidth="0.9"
          />
          <circle cx="56" cy="21" r="9" fill="#E6B8BC" fillOpacity="0.48" stroke="#8F3F4B" strokeWidth="0.95" />
          <circle cx="56" cy="21" r="5" fill="#D5939B" fillOpacity="0.4" stroke="#8F3F4B" strokeWidth="0.8" />
          <circle cx="56" cy="21" r="2" fill="#C9995A" fillOpacity="0.7" />
        </svg>
      );
    case 'olive':
      return (
        <svg
          width="68"
          height="46"
          viewBox="0 0 80 54"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 36C28 32 46 25 66 15" stroke="#6E7B64" strokeWidth="1.2" strokeLinecap="round" />
          {[
            { cx: 26, cy: 29, rot: -32 },
            { cx: 36, cy: 33, rot: 28 },
            { cx: 44, cy: 22, rot: -28 },
            { cx: 54, cy: 26, rot: 25 },
            { cx: 61, cy: 16, rot: -20 },
          ].map((leaf, i) => (
            <ellipse
              key={i}
              cx={leaf.cx}
              cy={leaf.cy}
              rx="6.5"
              ry="2.6"
              transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
              fill="#8C9A7F"
              fillOpacity="0.36"
              stroke="#67755E"
              strokeWidth="0.85"
            />
          ))}
        </svg>
      );
    case 'lavender':
    default:
      return (
        <svg
          width="68"
          height="46"
          viewBox="0 0 80 54"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path d="M14 42C28 35 44 26 64 13" stroke="#756E78" strokeWidth="1.1" strokeLinecap="round" />
          {[
            { cx: 43, cy: 24 },
            { cx: 48, cy: 20 },
            { cx: 53, cy: 22 },
            { cx: 55, cy: 16 },
            { cx: 60, cy: 17 },
            { cx: 62, cy: 12 },
          ].map((bud, i) => (
            <ellipse
              key={i}
              cx={bud.cx}
              cy={bud.cy}
              rx="3"
              ry="1.8"
              transform={`rotate(-35 ${bud.cx} ${bud.cy})`}
              fill="#B78998"
              fillOpacity="0.58"
              stroke="#7A4C5D"
              strokeWidth="0.7"
            />
          ))}
        </svg>
      );
  }
};
