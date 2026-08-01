import React from 'react';

interface SvgProps {
  className?: string;
  size?: number;
}

// Kutty The Eagle mascot vector component - Pure character, zero background/box
export const KuttySvg: React.FC<{
  className?: string;
  pose?: 'idle' | 'happy' | 'soar' | 'tilt' | 'dance';
  size?: number;
}> = ({ className = '', pose = 'idle', size = 160 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 220"
      className={`inline-block transition-all duration-300 select-none ${
        pose === 'happy'
          ? 'animate-bounce'
          : pose === 'dance'
          ? 'animate-pulse scale-110 -rotate-3'
          : pose === 'soar'
          ? 'scale-110 -translate-y-2'
          : pose === 'tilt'
          ? 'rotate-6'
          : ''
      } ${className}`}
    >
      <defs>
        <filter id="kuttySoftShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.12" />
        </filter>
        <linearGradient id="kuttyBeakGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fcd34d" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="kuttyBodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#854d0e" />
          <stop offset="100%" stopColor="#713f12" />
        </linearGradient>
        <linearGradient id="kuttyFeatherGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a16207" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
      </defs>

      <g filter="url(#kuttySoftShadow)">
        {/* Soft shadow under feet */}
        <ellipse cx="100" cy="205" rx="42" ry="7" fill="#000000" opacity="0.15" />

        {/* Tail Feathers */}
        <path d="M 60 160 Q 40 180 50 190 Q 70 175 70 160 Z" fill="#713f12" stroke="#451a03" strokeWidth="3" />
        <path d="M 140 160 Q 160 180 150 190 Q 130 175 130 160 Z" fill="#713f12" stroke="#451a03" strokeWidth="3" />
        <path d="M 100 170 Q 100 198 100 200 Q 108 198 115 170 Z" fill="#ffffff" stroke="#451a03" strokeWidth="3" />

        {/* Feet / Claws */}
        <g stroke="#d97706" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="#f59e0b">
          {/* Left Foot */}
          <path d="M 75 180 L 62 198 M 75 180 L 75 200 M 75 180 L 86 198" />
          {/* Right Foot */}
          <path d="M 125 180 L 114 198 M 125 180 L 125 200 M 125 180 L 136 198" />
        </g>

        {/* Fluffy Brown Body */}
        <path
          d="M 65 115 C 50 145 60 185 100 185 C 140 185 150 145 135 115 Z"
          fill="url(#kuttyBodyGrad)"
          stroke="#451a03"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Body Feather Texture */}
        <path d="M 80 145 Q 85 150 90 145 M 110 145 Q 115 150 120 145" fill="none" stroke="#a16207" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 88 160 Q 93 165 98 160 M 102 160 Q 107 165 112 160" fill="none" stroke="#a16207" strokeWidth="2.5" strokeLinecap="round" />

        {/* Fluffy White Chest Collar / Bib */}
        <path
          d="M 68 112 C 70 140 85 155 100 155 C 115 155 130 140 132 112 C 120 120 100 122 68 112 Z"
          fill="#ffffff"
          stroke="#451a03"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Letter 'K' Emblem on Chest */}
        <text
          x="100"
          y="142"
          textAnchor="middle"
          fontSize="20"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          fill="#451a03"
        >
          K
        </text>

        {/* Left Wing (Resting) */}
        <path
          d="M 65 115 C 42 125 45 165 72 155 Z"
          fill="url(#kuttyFeatherGrad)"
          stroke="#451a03"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Right Wing (Waving up in greeting) */}
        {pose === 'soar' ? (
          <path
            d="M 135 115 C 180 85 185 140 130 155 Z"
            fill="url(#kuttyFeatherGrad)"
            stroke="#451a03"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        ) : (
          <g>
            {/* Extended Waving Wing Feathers */}
            <path
              d="M 132 120 C 165 95 180 65 160 50 C 145 40 135 70 128 110 Z"
              fill="url(#kuttyFeatherGrad)"
              stroke="#451a03"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Wing Feather Details */}
            <path d="M 152 60 C 168 75 165 100 140 115" fill="none" stroke="#451a03" strokeWidth="2.5" />
            <path d="M 142 70 C 158 85 155 105 135 120" fill="none" stroke="#451a03" strokeWidth="2.5" />
          </g>
        )}

        {/* Big Fluffy White Head */}
        <path
          d="M 100 25 C 60 25 50 60 52 85 C 54 110 75 120 100 120 C 125 120 146 110 148 85 C 150 60 140 25 100 25 Z"
          fill="#ffffff"
          stroke="#451a03"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Cute Head Feather Crown Tuft */}
        <path
          d="M 90 26 Q 100 10 106 25 Q 115 15 120 28 Q 105 28 90 26 Z"
          fill="#ffffff"
          stroke="#451a03"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Blush Cheeks */}
        <ellipse cx="68" cy="86" rx="8" ry="5" fill="#f43f5e" opacity="0.35" />
        <ellipse cx="132" cy="86" rx="8" ry="5" fill="#f43f5e" opacity="0.35" />

        {/* Big Expressive Glossy Eyes */}
        {pose === 'happy' || pose === 'dance' ? (
          <>
            {/* Happy Curved Eyes */}
            <path d="M 72 74 Q 82 58 92 74" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 108 74 Q 118 58 128 74" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
          </>
        ) : pose === 'tilt' ? (
          <>
            {/* Curious Eyes */}
            <circle cx="82" cy="70" r="10" fill="#1e293b" />
            <circle cx="79" cy="66" r="4" fill="#ffffff" />
            <circle cx="84" cy="73" r="1.5" fill="#ffffff" />

            <circle cx="118" cy="70" r="10" fill="#1e293b" />
            <circle cx="115" cy="66" r="4" fill="#ffffff" />
            <circle cx="120" cy="73" r="1.5" fill="#ffffff" />
          </>
        ) : (
          <>
            {/* Standard Glossy Big Eyes */}
            <circle cx="82" cy="70" r="11" fill="#1e293b" />
            <circle cx="79" cy="66" r="4.5" fill="#ffffff" />
            <circle cx="85" cy="73" r="2" fill="#ffffff" />

            <circle cx="118" cy="70" r="11" fill="#1e293b" />
            <circle cx="115" cy="66" r="4.5" fill="#ffffff" />
            <circle cx="121" cy="73" r="2" fill="#ffffff" />
          </>
        )}

        {/* Golden Curved Eagle Beak */}
        <path
          d="M 86 78 C 86 78 100 76 114 78 C 114 96 106 108 100 108 C 94 108 86 96 86 78 Z"
          fill="url(#kuttyBeakGrad)"
          stroke="#b45309"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Beak Nostril & Smile Details */}
        <path d="M 92 84 Q 100 87 108 84" fill="none" stroke="#92400e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 88 92 Q 100 102 112 92" fill="none" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
};

// Generic Symbol Render component for words & stickers
// High quality, recognizable, semi-realistic cartoon illustrations with accurate colors and distinguishing details!
export const WordSymbolSvg: React.FC<{ symbol: string; size?: number; className?: string }> = ({
  symbol,
  size = 120,
  className = '',
}) => {
  const normKey = (symbol || '').toLowerCase().trim();

  switch (normKey) {
    case 'mango':
    case 'மாம்பழம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="mangoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="60%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          {/* Stem & Leaf */}
          <path d="M 50 18 Q 45 10 48 4" fill="none" stroke="#451a03" strokeWidth="4" strokeLinecap="round" />
          <path d="M 48 10 Q 65 2 72 14 Q 58 18 48 10 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          {/* Realistic Teardrop Mango Fruit */}
          <path
            d="M 50 18 C 75 18 88 45 80 72 C 72 95 42 100 28 85 C 16 70 20 40 38 22 C 43 18 47 18 50 18 Z"
            fill="url(#mangoGrad)"
            stroke="#78350f"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Glossy Highlight */}
          <ellipse cx="40" cy="40" rx="8" ry="18" fill="#ffffff" opacity="0.4" transform="rotate(-25 40 40)" />
        </svg>
      );

    case 'apple':
    case 'ஆப்பிள்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="appleGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
          {/* Stem */}
          <path d="M 50 22 Q 46 10 54 4" stroke="#451a03" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Leaf */}
          <path d="M 52 12 Q 68 6 66 18 Q 54 20 52 12 Z" fill="#22c55e" stroke="#14532d" strokeWidth="3" />
          {/* Apple Body with classic lobed bottom */}
          <path
            d="M 50 24 C 25 18 10 45 22 75 C 32 98 46 92 50 86 C 54 92 68 98 78 75 C 90 45 75 18 50 24 Z"
            fill="url(#appleGrad)"
            stroke="#7f1d1d"
            strokeWidth="4"
          />
          <ellipse cx="36" cy="40" rx="7" ry="16" fill="#ffffff" opacity="0.4" transform="rotate(-20 36 40)" />
        </svg>
      );

    case 'banana':
    case 'வாழைப்பழம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Realistic Bunch / Curved Banana */}
          <path
            d="M 22 20 C 42 12 85 28 82 78 C 68 85 46 64 22 20 Z"
            fill="#facc15"
            stroke="#713f12"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M 32 30 Q 62 38 72 70" stroke="#eab308" strokeWidth="3" fill="none" />
          <path d="M 22 20 L 16 10" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
          <path d="M 82 78 L 86 84" stroke="#451a03" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'peacock':
    case 'மயில்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Fan feathers with eyespots */}
          <path d="M 50 65 C 10 10 0 50 50 65 Z" fill="#0284c7" stroke="#0c4a6e" strokeWidth="3" />
          <path d="M 50 65 C 90 10 100 50 50 65 Z" fill="#0284c7" stroke="#0c4a6e" strokeWidth="3" />
          <path d="M 50 65 C 25 0 75 0 50 65 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <path d="M 50 65 C 0 30 20 80 50 65 Z" fill="#0369a1" stroke="#0c4a6e" strokeWidth="3" />
          <path d="M 50 65 C 100 30 80 80 50 65 Z" fill="#0369a1" stroke="#0c4a6e" strokeWidth="3" />
          {/* Peacock Feather Eyes */}
          <circle cx="28" cy="30" r="5" fill="#f59e0b" />
          <circle cx="28" cy="30" r="2.5" fill="#2563eb" />
          <circle cx="72" cy="30" r="5" fill="#f59e0b" />
          <circle cx="72" cy="30" r="2.5" fill="#2563eb" />
          <circle cx="50" cy="18" r="5" fill="#f59e0b" />
          <circle cx="50" cy="18" r="2.5" fill="#2563eb" />
          {/* Body & Head */}
          <path d="M 50 35 C 40 35 38 55 46 78 L 54 78 C 62 55 60 35 50 35 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="4" />
          <circle cx="50" cy="28" r="10" fill="#2563eb" stroke="#1e3a8a" strokeWidth="3" />
          <circle cx="47" cy="26" r="2" fill="#ffffff" />
          <path d="M 45 30 L 40 32 L 45 34 Z" fill="#f59e0b" />
          {/* Feather Crown */}
          <path d="M 50 18 L 50 10 M 47 18 L 43 11 M 53 18 L 57 11" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'temple':
    case 'கோவில்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Multi-tiered Dravidian Gopuram Tower */}
          <path d="M 42 12 L 58 12 L 62 28 L 38 28 Z" fill="#f97316" stroke="#7c2d12" strokeWidth="3" />
          <path d="M 34 28 L 66 28 L 71 50 L 29 50 Z" fill="#ea580c" stroke="#7c2d12" strokeWidth="3" />
          <path d="M 22 50 L 78 50 L 83 80 L 17 80 Z" fill="#c2410c" stroke="#7c2d12" strokeWidth="4" />
          <rect x="12" y="80" width="76" height="12" fill="#9a3412" stroke="#7c2d12" strokeWidth="3" />
          {/* Temple Door */}
          <path d="M 42 92 L 42 68 Q 50 62 58 68 L 58 92 Z" fill="#451a03" stroke="#fef08a" strokeWidth="3" />
          {/* Golden Kalasams at Top */}
          <path d="M 44 12 L 44 4 M 50 12 L 50 2 M 56 12 L 56 4" stroke="#eab308" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="44" cy="4" r="2" fill="#fef08a" />
          <circle cx="50" cy="2" r="2.5" fill="#fef08a" />
          <circle cx="56" cy="4" r="2" fill="#fef08a" />
        </svg>
      );

    case 'lamp':
    case 'விளக்கு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Glowing Oil Lamp / Brass Diya */}
          {/* Flame Halo */}
          <circle cx="50" cy="25" r="20" fill="#fef08a" opacity="0.3" className="animate-pulse" />
          {/* Flame */}
          <path d="M 50 8 C 62 25 62 42 50 50 C 38 42 38 25 50 8 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
          <path d="M 50 20 C 56 28 56 36 50 42 C 44 36 44 28 50 20 Z" fill="#fef08a" />
          {/* Brass Diya Base */}
          <path d="M 16 50 Q 50 44 84 50 Q 90 75 50 88 Q 10 75 16 50 Z" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          <path d="M 30 88 L 70 88 L 75 96 L 25 96 Z" fill="#b45309" stroke="#78350f" strokeWidth="3" />
        </svg>
      );

    case 'coconut':
    case 'தேங்காய்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Whole brown coconut husk behind */}
          <ellipse cx="62" cy="45" rx="30" ry="32" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          {/* Cut Half Coconut with white meat and liquid */}
          <circle cx="42" cy="55" r="32" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <circle cx="42" cy="55" r="24" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <circle cx="42" cy="55" r="15" fill="#38bdf8" opacity="0.3" />
        </svg>
      );

    case 'cow':
    case 'பசு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Real Cow - Spots, Horns, Udder, Tail, Snout */}
          {/* Udder */}
          <ellipse cx="50" cy="72" rx="8" ry="6" fill="#fca5a5" stroke="#e11d48" strokeWidth="2" />
          {/* Tail */}
          <path d="M 80 50 Q 90 58 86 74" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
          {/* Body */}
          <rect x="26" y="38" width="54" height="36" rx="14" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
          {/* Spots */}
          <path d="M 32 42 Q 42 38 40 54 Q 30 52 32 42 Z" fill="#1e293b" />
          <circle cx="65" cy="56" r="7" fill="#1e293b" />
          <circle cx="52" cy="45" r="5" fill="#1e293b" />
          {/* Four Legs */}
          <rect x="32" y="74" width="7" height="18" rx="3" fill="#1e293b" />
          <rect x="42" y="74" width="7" height="18" rx="3" fill="#1e293b" />
          <rect x="60" y="74" width="7" height="18" rx="3" fill="#1e293b" />
          <rect x="70" y="74" width="7" height="18" rx="3" fill="#1e293b" />
          {/* Head */}
          <circle cx="20" cy="34" r="14" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
          {/* Pink Snout with Nostrils */}
          <ellipse cx="14" cy="38" rx="9" ry="7" fill="#fda4af" stroke="#9f1239" strokeWidth="2" />
          <circle cx="12" cy="38" r="1.5" fill="#9f1239" />
          <circle cx="16" cy="38" r="1.5" fill="#9f1239" />
          {/* Eye */}
          <circle cx="22" cy="30" r="3" fill="#1e293b" />
          {/* Curved Horns */}
          <path d="M 18 20 Q 14 8 8 12" stroke="#f59e0b" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 24 20 Q 28 8 34 12" stroke="#f59e0b" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Ear */}
          <ellipse cx="29" cy="32" rx="6" ry="3.5" fill="#ffffff" stroke="#1e293b" strokeWidth="2" transform="rotate(15 29 32)" />
        </svg>
      );

    case 'mother':
    case 'அம்மா':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Tamil Mother with Saree, Bindi, Flowers in Hair */}
          {/* Hair Bun */}
          <circle cx="64" cy="28" r="12" fill="#0f172a" />
          <circle cx="66" cy="28" r="6" fill="#fef08a" /> {/* Jasmine flowers in hair */}
          {/* Head */}
          <circle cx="48" cy="34" r="18" fill="#fde047" opacity="0.3" />
          <circle cx="48" cy="34" r="17" fill="#fed7aa" stroke="#7c2d12" strokeWidth="4" />
          {/* Black Hair front */}
          <path d="M 31 30 C 35 12 61 12 65 30 Z" fill="#0f172a" />
          {/* Red Bindi */}
          <circle cx="48" cy="30" r="3" fill="#dc2626" />
          {/* Kind Eyes & Smile */}
          <circle cx="42" cy="35" r="2" fill="#0f172a" />
          <circle cx="54" cy="35" r="2" fill="#0f172a" />
          <path d="M 44 42 Q 48 46 52 42" fill="none" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" />
          {/* Traditional Pink & Gold Saree */}
          <path d="M 20 88 C 20 54 76 54 76 88 Z" fill="#db2777" stroke="#831843" strokeWidth="4" />
          <path d="M 30 58 L 68 88" stroke="#fef08a" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'flower':
    case 'red_flower':
    case 'பூ':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Stem & Leaves */}
          <path d="M 50 50 L 50 92" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
          <path d="M 50 72 Q 30 65 24 76 Q 40 86 50 74" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <path d="M 50 78 Q 70 70 76 82 Q 60 92 50 80" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          {/* Petals */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <circle
              key={i}
              cx={50 + 20 * Math.cos((deg * Math.PI) / 180)}
              cy={40 + 20 * Math.sin((deg * Math.PI) / 180)}
              r="15"
              fill="#e11d48"
              stroke="#881337"
              strokeWidth="3"
            />
          ))}
          {/* Center */}
          <circle cx="50" cy="40" r="14" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
        </svg>
      );

    case 'red':
    case 'சிவப்பு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <rect x="15" y="15" width="70" height="70" rx="24" fill="#dc2626" stroke="#7f1d1d" strokeWidth="5" />
          <circle cx="50" cy="50" r="22" fill="#ef4444" />
          <path d="M 30 28 Q 50 18 70 28" stroke="#fca5a5" strokeWidth="5" fill="none" strokeLinecap="round" />
          <text x="50" y="58" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900">
            சிவப்பு
          </text>
        </svg>
      );

    case 'dog':
    case 'நாய்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Tail */}
          <path d="M 76 52 Q 92 40 84 30" fill="none" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="52" cy="62" rx="26" ry="20" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          {/* Legs */}
          <rect x="34" y="76" width="7" height="16" rx="3" fill="#78350f" />
          <rect x="62" y="76" width="7" height="16" rx="3" fill="#78350f" />
          {/* Head */}
          <circle cx="30" cy="38" r="18" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          {/* Floppy Brown Ears */}
          <path d="M 16 28 Q 6 46 18 52 Z" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <path d="M 44 28 Q 54 46 42 52 Z" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          {/* Eyes, Snout, Tongue */}
          <circle cx="25" cy="35" r="3" fill="#1e293b" />
          <circle cx="35" cy="35" r="3" fill="#1e293b" />
          <ellipse cx="30" cy="42" rx="5" ry="3.5" fill="#1e293b" />
          <path d="M 30 45 L 30 52" stroke="#f43f5e" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'tree':
    case 'மரம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Textured Trunk */}
          <path d="M 40 48 L 38 92 L 62 92 L 60 48 Z" fill="#78350f" stroke="#451a03" strokeWidth="4" />
          <path d="M 48 60 L 48 85" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
          {/* Lush Tree Canopy */}
          <circle cx="34" cy="40" r="22" fill="#15803d" stroke="#14532d" strokeWidth="4" />
          <circle cx="66" cy="40" r="22" fill="#15803d" stroke="#14532d" strokeWidth="4" />
          <circle cx="50" cy="24" r="24" fill="#22c55e" stroke="#14532d" strokeWidth="4" />
          {/* Red Apples/Fruits on tree */}
          <circle cx="38" cy="28" r="4" fill="#ef4444" />
          <circle cx="62" cy="34" r="4" fill="#ef4444" />
          <circle cx="50" cy="44" r="4" fill="#ef4444" />
        </svg>
      );

    case 'parrot':
    case 'கிளி':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Long green tail */}
          <path d="M 60 62 L 80 92 L 68 94 Z" fill="#15803d" stroke="#14532d" strokeWidth="3" />
          {/* Green Body */}
          <ellipse cx="48" cy="54" rx="20" ry="26" fill="#22c55e" stroke="#14532d" strokeWidth="4" />
          {/* Head */}
          <circle cx="36" cy="28" r="16" fill="#22c55e" stroke="#14532d" strokeWidth="4" />
          {/* Red Hooked Beak */}
          <path d="M 26 28 Q 10 28 18 42 Q 26 38 28 34 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          {/* Ring neck */}
          <path d="M 30 38 Q 38 42 44 38" stroke="#dc2626" strokeWidth="3" fill="none" />
          <circle cx="34" cy="24" r="3" fill="#1e293b" />
          <path d="M 45 42 Q 62 55 50 72 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
        </svg>
      );

    case 'crow':
    case 'காகம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 62 60 L 84 74 L 72 82 Z" fill="#0f172a" stroke="#000000" strokeWidth="3" />
          <ellipse cx="46" cy="54" rx="20" ry="22" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          <circle cx="34" cy="32" r="15" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
          {/* Yellow Beak */}
          <path d="M 22 32 L 6 36 L 22 40 Z" fill="#eab308" stroke="#713f12" strokeWidth="3" />
          <circle cx="32" cy="28" r="3" fill="#ffffff" />
          <circle cx="32" cy="28" r="1.5" fill="#0f172a" />
        </svg>
      );

    case 'chilli':
    case 'மிளகாய்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path
            d="M 28 22 C 18 48 32 85 76 90 C 82 80 50 50 38 22 Z"
            fill="#dc2626"
            stroke="#7f1d1d"
            strokeWidth="4"
          />
          <path d="M 26 22 Q 33 12 40 22 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <path d="M 33 15 L 28 6" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'cat':
    case 'பூனை':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <ellipse cx="50" cy="60" rx="24" ry="20" fill="#f97316" stroke="#7c2d12" strokeWidth="4" />
          <path d="M 72 58 Q 88 50 82 35" stroke="#7c2d12" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="36" r="18" fill="#f97316" stroke="#7c2d12" strokeWidth="4" />
          {/* Triangular Ears */}
          <polygon points="34,22 42,8 48,24" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
          <polygon points="66,22 58,8 52,24" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
          {/* Eyes & Whiskers */}
          <circle cx="42" cy="34" r="2.5" fill="#1e293b" />
          <circle cx="58" cy="34" r="2.5" fill="#1e293b" />
          <polygon points="50,38 47,41 53,41" fill="#f43f5e" />
          <line x1="32" y1="38" x2="20" y2="36" stroke="#7c2d12" strokeWidth="2" />
          <line x1="32" y1="41" x2="18" y2="42" stroke="#7c2d12" strokeWidth="2" />
          <line x1="68" y1="38" x2="80" y2="36" stroke="#7c2d12" strokeWidth="2" />
          <line x1="68" y1="41" x2="82" y2="42" stroke="#7c2d12" strokeWidth="2" />
        </svg>
      );

    case 'sun':
    case 'சூரியன்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="24" fill="#f59e0b" stroke="#78350f" strokeWidth="4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <line
              key={i}
              x1={50 + 30 * Math.cos((angle * Math.PI) / 180)}
              y1={50 + 30 * Math.sin((angle * Math.PI) / 180)}
              x2={50 + 42 * Math.cos((angle * Math.PI) / 180)}
              y2={50 + 42 * Math.sin((angle * Math.PI) / 180)}
              stroke="#fbbf24"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ))}
          <circle cx="42" cy="48" r="2.5" fill="#1e293b" />
          <circle cx="58" cy="48" r="2.5" fill="#1e293b" />
          <path d="M 43 55 Q 50 62 57 55" fill="none" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'moon':
    case 'நிலா':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path
            d="M 60 12 C 28 12 12 38 22 70 C 32 92 64 96 86 74 C 54 74 38 48 60 12 Z"
            fill="#fef08a"
            stroke="#b45309"
            strokeWidth="4"
          />
          <circle cx="68" cy="32" r="3.5" fill="#f59e0b" opacity="0.6" />
          <circle cx="78" cy="52" r="2.5" fill="#f59e0b" opacity="0.6" />
        </svg>
      );

    case 'star':
    case 'நட்சத்திரம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <polygon
            points="50,8 63,35 92,38 71,58 78,86 50,70 22,86 29,58 8,38 37,35"
            fill="#f59e0b"
            stroke="#78350f"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'book':
    case 'புத்தகம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 12 24 L 50 34 L 88 24 L 88 76 L 50 86 L 12 76 Z" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="4" />
          <line x1="50" y1="34" x2="50" y2="86" stroke="#1e3a8a" strokeWidth="4" />
          <line x1="22" y1="40" x2="44" y2="45" stroke="#bfdbfe" strokeWidth="3" />
          <line x1="22" y1="52" x2="44" y2="57" stroke="#bfdbfe" strokeWidth="3" />
          <line x1="56" y1="45" x2="78" y2="40" stroke="#bfdbfe" strokeWidth="3" />
          <line x1="56" y1="57" x2="78" y2="52" stroke="#bfdbfe" strokeWidth="3" />
        </svg>
      );

    case 'ball':
    case 'பந்து':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="36" fill="#ef4444" stroke="#7f1d1d" strokeWidth="4" />
          <path d="M 18 32 Q 50 62 82 32" fill="none" stroke="#f8fafc" strokeWidth="6" />
          <path d="M 18 68 Q 50 38 82 68" fill="none" stroke="#3b82f6" strokeWidth="6" />
        </svg>
      );

    case 'fish':
    case 'மீன்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 75 50 C 40 18 15 38 10 50 C 15 62 40 82 75 50 Z" fill="#06b6d4" stroke="#083344" strokeWidth="4" />
          <polygon points="75,50 95,28 88,50 95,72" fill="#0891b2" stroke="#083344" strokeWidth="3" />
          <circle cx="28" cy="44" r="4" fill="#1e293b" />
          <circle cx="27" cy="43" r="1.5" fill="#ffffff" />
        </svg>
      );

    case 'pineapple':
    case 'அன்னாசி':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Leaves */}
          <path d="M 50 25 C 40 5 30 15 42 30 C 50 10 50 10 58 30 C 70 15 60 5 50 25 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          {/* Body */}
          <ellipse cx="50" cy="62" rx="28" ry="32" fill="#f59e0b" stroke="#78350f" strokeWidth="4" />
          {/* Diamond texture */}
          <line x1="30" y1="45" x2="70" y2="75" stroke="#b45309" strokeWidth="3" />
          <line x1="30" y1="75" x2="70" y2="45" stroke="#b45309" strokeWidth="3" />
          <line x1="38" y1="36" x2="62" y2="88" stroke="#b45309" strokeWidth="3" />
          <line x1="38" y1="88" x2="62" y2="36" stroke="#b45309" strokeWidth="3" />
        </svg>
      );

    case 'goat':
    case 'ஆடு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Goat body */}
          <ellipse cx="52" cy="60" rx="30" ry="20" fill="#f8fafc" stroke="#334155" strokeWidth="4" />
          {/* Legs */}
          <line x1="32" y1="78" x2="32" y2="92" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <line x1="42" y1="78" x2="42" y2="92" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <line x1="62" y1="78" x2="62" y2="92" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <line x1="72" y1="78" x2="72" y2="92" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          {/* Head & Horns */}
          <ellipse cx="28" cy="42" rx="16" ry="14" fill="#f8fafc" stroke="#334155" strokeWidth="4" />
          <path d="M 28 30 C 22 15 12 20 18 32" stroke="#b45309" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="40" r="2.5" fill="#1e293b" />
        </svg>
      );

    case 'leaf':
    case 'இலை':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 20 80 Q 20 20 80 20 Q 80 80 20 80 Z" fill="#22c55e" stroke="#14532d" strokeWidth="4" />
          <line x1="20" y1="80" x2="80" y2="20" stroke="#14532d" strokeWidth="4" />
          <line x1="40" y1="60" x2="55" y2="65" stroke="#14532d" strokeWidth="2.5" />
          <line x1="50" y1="50" x2="68" y2="52" stroke="#14532d" strokeWidth="2.5" />
          <line x1="60" y1="40" x2="75" y2="42" stroke="#14532d" strokeWidth="2.5" />
        </svg>
      );

    case 'fly':
    case 'ஈ':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Wings */}
          <ellipse cx="36" cy="38" rx="20" ry="12" fill="#bae6fd" opacity="0.8" stroke="#0284c7" strokeWidth="3" transform="rotate(-30 36 38)" />
          <ellipse cx="64" cy="38" rx="20" ry="12" fill="#bae6fd" opacity="0.8" stroke="#0284c7" strokeWidth="3" transform="rotate(30 64 38)" />
          {/* Body */}
          <ellipse cx="50" cy="60" rx="18" ry="24" fill="#1e293b" stroke="#020617" strokeWidth="4" />
          {/* Head & Big Eyes */}
          <circle cx="50" cy="38" r="12" fill="#0f172a" />
          <circle cx="44" cy="34" r="5" fill="#dc2626" />
          <circle cx="56" cy="34" r="5" fill="#dc2626" />
        </svg>
      );

    case 'mortar':
    case 'உரல்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 25 30 L 30 80 L 70 80 L 75 30 Z" fill="#94a3b8" stroke="#334155" strokeWidth="5" strokeLinejoin="round" />
          <ellipse cx="50" cy="30" rx="25" ry="8" fill="#cbd5e1" stroke="#334155" strokeWidth="4" />
          {/* Pestle stick */}
          <rect x="44" y="10" width="12" height="45" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="3" transform="rotate(12 50 30)" />
        </svg>
      );

    case 'swing':
    case 'ஊஞ்சல்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <line x1="25" y1="10" x2="25" y2="70" stroke="#78350f" strokeWidth="4" />
          <line x1="75" y1="10" x2="75" y2="70" stroke="#78350f" strokeWidth="4" />
          <rect x="18" y="68" width="64" height="12" rx="4" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
        </svg>
      );

    case 'rat':
    case 'எலி':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Body */}
          <ellipse cx="55" cy="62" rx="26" ry="18" fill="#64748b" stroke="#1e293b" strokeWidth="4" />
          {/* Head & Ear */}
          <ellipse cx="28" cy="58" rx="14" ry="10" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
          <circle cx="34" cy="48" r="6" fill="#f43f5e" stroke="#1e293b" strokeWidth="2" />
          <circle cx="22" cy="56" r="2" fill="#0f172a" />
          {/* Long tail */}
          <path d="M 80 62 Q 95 62 90 40" stroke="#f43f5e" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ladder':
    case 'ஏணி':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <line x1="32" y1="10" x2="32" y2="90" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="68" y1="10" x2="68" y2="90" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
          <line x1="32" y1="28" x2="68" y2="28" stroke="#f59e0b" strokeWidth="4" />
          <line x1="32" y1="48" x2="68" y2="48" stroke="#f59e0b" strokeWidth="4" />
          <line x1="32" y1="68" x2="68" y2="68" stroke="#f59e0b" strokeWidth="4" />
        </svg>
      );

    case 'five':
    case 'ஐந்து':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="38" fill="#a855f7" stroke="#581c87" strokeWidth="4" />
          <text x="50" y="68" textAnchor="middle" fill="#ffffff" fontSize="52" fontWeight="900">5</text>
        </svg>
      );

    case 'camel':
    case 'ஒட்டகம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 20 70 L 20 90 M 32 70 L 32 90 M 68 70 L 68 90 M 78 70 L 78 90" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="50" cy="60" rx="30" ry="18" fill="#d97706" stroke="#78350f" strokeWidth="4" />
          {/* Hump */}
          <circle cx="50" cy="42" r="14" fill="#d97706" stroke="#78350f" strokeWidth="3" />
          {/* Neck & Head */}
          <path d="M 25 60 Q 15 40 18 20" stroke="#d97706" strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx="20" cy="18" r="6" fill="#d97706" />
        </svg>
      );

    case 'boat':
    case 'ஓடம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 15 55 L 30 80 L 70 80 L 85 55 Z" fill="#b45309" stroke="#451a03" strokeWidth="4" />
          {/* Sail */}
          <polygon points="50,15 50,52 78,52" fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
          <line x1="50" y1="12" x2="50" y2="55" stroke="#451a03" strokeWidth="4" />
        </svg>
      );

    case 'avvaiyar':
    case 'ஔவையார்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Elderly saint Avvaiyar with walking stick */}
          <circle cx="50" cy="30" r="16" fill="#fde047" stroke="#78350f" strokeWidth="3" />
          {/* White hair bun */}
          <circle cx="50" cy="14" r="9" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
          {/* Saree */}
          <path d="M 28 85 L 50 44 L 72 85 Z" fill="#ea580c" stroke="#7c2d12" strokeWidth="4" />
          {/* Walking stick */}
          <line x1="75" y1="35" x2="75" y2="90" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'eye':
    case 'கண்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 10 50 Q 50 15 90 50 Q 50 85 10 50 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="5" />
          <circle cx="50" cy="50" r="18" fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
          <circle cx="50" cy="50" r="9" fill="#0f172a" />
          <circle cx="45" cy="45" r="3" fill="#ffffff" />
        </svg>
      );

    case 'lion':
    case 'சிங்கம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Mane */}
          <circle cx="50" cy="50" r="38" fill="#b45309" stroke="#78350f" strokeWidth="4" />
          {/* Face */}
          <circle cx="50" cy="50" r="24" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
          <circle cx="42" cy="46" r="3" fill="#1e293b" />
          <circle cx="58" cy="46" r="3" fill="#1e293b" />
          <polygon points="50,52 46,58 54,58" fill="#78350f" />
        </svg>
      );

    case 'wheel':
    case 'சக்கரம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="38" fill="#cbd5e1" stroke="#334155" strokeWidth="6" />
          <circle cx="50" cy="50" r="10" fill="#f59e0b" stroke="#78350f" strokeWidth="3" />
          {[0, 45, 90, 135].map((ang) => (
            <line
              key={ang}
              x1={50 - 36 * Math.cos((ang * Math.PI) / 180)}
              y1={50 - 36 * Math.sin((ang * Math.PI) / 180)}
              x2={50 + 36 * Math.cos((ang * Math.PI) / 180)}
              y2={50 + 36 * Math.sin((ang * Math.PI) / 180)}
              stroke="#334155"
              strokeWidth="4"
            />
          ))}
        </svg>
      );

    case 'drum':
    case 'டமாரம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <polygon points="20,25 80,25 65,75 35,75" fill="#f59e0b" stroke="#78350f" strokeWidth="5" />
          <ellipse cx="50" cy="25" rx="30" ry="8" fill="#fef08a" stroke="#78350f" strokeWidth="3" />
          <line x1="30" y1="12" x2="42" y2="24" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <line x1="70" y1="12" x2="58" y2="24" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'money':
    case 'பணம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <rect x="15" y="30" width="70" height="42" rx="8" fill="#22c55e" stroke="#14532d" strokeWidth="4" />
          <circle cx="50" cy="51" r="12" fill="#15803d" stroke="#ffffff" strokeWidth="2" />
          <text x="50" y="57" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900">₹</text>
        </svg>
      );

    case 'tomato':
    case 'தக்காளி':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="55" r="32" fill="#ef4444" stroke="#991b1b" strokeWidth="4" />
          <path d="M 50 23 L 42 16 L 50 28 L 58 16 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
        </svg>
      );

    case 'fox':
    case 'நரி':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <polygon points="50,75 20,30 80,30" fill="#ea580c" stroke="#7c2d12" strokeWidth="4" />
          <polygon points="25,30 18,10 38,25" fill="#ea580c" stroke="#7c2d12" strokeWidth="3" />
          <polygon points="75,30 82,10 62,25" fill="#ea580c" stroke="#7c2d12" strokeWidth="3" />
          <circle cx="38" cy="42" r="3" fill="#1e293b" />
          <circle cx="62" cy="42" r="3" fill="#1e293b" />
          <circle cx="50" cy="70" r="5" fill="#1e293b" />
        </svg>
      );

    case 'elephant':
    case 'யானை':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="48" r="32" fill="#94a3b8" stroke="#334155" strokeWidth="4" />
          {/* Ears */}
          <ellipse cx="22" cy="48" rx="14" ry="20" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
          <ellipse cx="78" cy="48" rx="14" ry="20" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
          {/* Trunk */}
          <path d="M 50 60 Q 50 85 68 75" stroke="#94a3b8" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M 50 60 Q 50 85 68 75" stroke="#334155" strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.3" />
        </svg>
      );

    case 'train':
    case 'ரயில்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <rect x="20" y="30" width="60" height="42" rx="8" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="4" />
          <rect x="28" y="38" width="18" height="14" rx="3" fill="#93c5fd" />
          <rect x="54" y="38" width="18" height="14" rx="3" fill="#93c5fd" />
          <circle cx="35" cy="76" r="8" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="65" cy="76" r="8" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        </svg>
      );

    case 'laddu':
    case 'லட்டு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="32" fill="#f59e0b" stroke="#78350f" strokeWidth="4" />
          <circle cx="42" cy="42" r="3" fill="#b45309" />
          <circle cx="58" cy="48" r="3" fill="#b45309" />
          <circle cx="48" cy="58" r="3.5" fill="#b45309" />
        </svg>
      );

    case 'beetle':
    case 'வண்டு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="55" r="28" fill="#ef4444" stroke="#7f1d1d" strokeWidth="4" />
          <line x1="50" y1="27" x2="50" y2="83" stroke="#0f172a" strokeWidth="4" />
          <circle cx="38" cy="45" r="4" fill="#0f172a" />
          <circle cx="62" cy="45" r="4" fill="#0f172a" />
          <circle cx="40" cy="68" r="4" fill="#0f172a" />
          <circle cx="60" cy="68" r="4" fill="#0f172a" />
          <circle cx="50" cy="30" r="10" fill="#0f172a" />
        </svg>
      );

    case 'bird':
    case 'பறவை':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <path d="M 20 60 C 40 20 70 30 85 45 C 65 65 40 75 20 60 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="4" />
          <polygon points="85,45 98,40 88,52" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
          <circle cx="70" cy="40" r="3" fill="#0f172a" />
        </svg>
      );

    case 'house':
    case 'home':
    case 'வீடு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Chimney */}
          <rect x="68" y="22" width="10" height="20" fill="#991b1b" stroke="#451a03" strokeWidth="2" />
          {/* House Body */}
          <rect x="22" y="48" width="56" height="42" rx="4" fill="#fef08a" stroke="#78350f" strokeWidth="4" />
          {/* Roof */}
          <polygon points="50,14 14,50 86,50" fill="#dc2626" stroke="#7f1d1d" strokeWidth="4" strokeLinejoin="round" />
          {/* Door */}
          <path d="M 42 90 L 42 66 Q 50 60 58 66 L 58 90 Z" fill="#b45309" stroke="#451a03" strokeWidth="3" />
          <circle cx="55" cy="78" r="2" fill="#fef08a" />
          {/* Windows */}
          <rect x="28" y="58" width="10" height="12" rx="2" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          <rect x="62" y="58" width="10" height="12" rx="2" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
        </svg>
      );

    case 'icecream':
    case 'பனிக்கூழ்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Waffle Cone */}
          <polygon points="50,92 28,48 72,48" fill="#d97706" stroke="#78350f" strokeWidth="4" strokeLinejoin="round" />
          <line x1="36" y1="48" x2="48" y2="82" stroke="#b45309" strokeWidth="2" />
          <line x1="64" y1="48" x2="52" y2="82" stroke="#b45309" strokeWidth="2" />
          {/* Scoops */}
          <circle cx="50" cy="42" r="22" fill="#f43f5e" stroke="#881337" strokeWidth="3" />
          <circle cx="50" cy="26" r="18" fill="#fef08a" stroke="#b45309" strokeWidth="3" />
          {/* Cherry */}
          <circle cx="50" cy="10" r="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
          <path d="M 50 10 Q 56 2 62 6" fill="none" stroke="#15803d" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'jug':
    case 'கூஜா':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Handle */}
          <path d="M 30 38 C 10 38 10 70 30 74" fill="none" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
          {/* Body */}
          <path d="M 32 30 C 32 20 68 20 68 30 C 68 40 82 50 78 82 C 75 88 25 88 22 82 C 18 50 32 40 32 30 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="4" strokeLinejoin="round" />
          <ellipse cx="50" cy="28" rx="18" ry="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
          {/* Water Stripe */}
          <path d="M 26 62 Q 50 70 74 62" fill="none" stroke="#0284c7" strokeWidth="4" />
        </svg>
      );

    case 'kite':
    case 'பட்டம்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Diamond Body */}
          <polygon points="50,10 82,50 50,82 18,50" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="50,10 82,50 50,50" fill="#ef4444" />
          <polygon points="50,50 50,82 18,50" fill="#f59e0b" />
          {/* Wooden Frame Lines */}
          <line x1="50" y1="10" x2="50" y2="82" stroke="#1e3a8a" strokeWidth="3" />
          <line x1="18" y1="50" x2="82" y2="50" stroke="#1e3a8a" strokeWidth="3" />
          {/* Tail Ribbon */}
          <path d="M 50 82 Q 62 90 54 98" fill="none" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
          <polygon points="54,98 48,94 56,92" fill="#f43f5e" />
        </svg>
      );

    case 'nest':
    case 'கூடு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Eggs */}
          <ellipse cx="38" cy="46" rx="9" ry="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" transform="rotate(-15 38 46)" />
          <ellipse cx="50" cy="40" rx="9" ry="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <ellipse cx="62" cy="46" rx="9" ry="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" transform="rotate(15 62 46)" />
          {/* Twig Nest Bowl */}
          <path d="M 16 52 C 16 85 84 85 84 52 C 72 62 28 62 16 52 Z" fill="#b45309" stroke="#451a03" strokeWidth="4" strokeLinejoin="round" />
          <path d="M 22 58 Q 50 78 78 58" fill="none" stroke="#78350f" strokeWidth="3" />
          <path d="M 28 66 Q 50 82 72 66" fill="none" stroke="#78350f" strokeWidth="2.5" />
        </svg>
      );

    case 'orange':
    case 'ஆரஞ்சு':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <circle cx="48" cy="54" r="32" fill="#f97316" stroke="#c2410c" strokeWidth="4" />
          {/* Texture Dots */}
          <circle cx="36" cy="42" r="1.5" fill="#ea580c" />
          <circle cx="58" cy="50" r="1.5" fill="#ea580c" />
          <circle cx="42" cy="65" r="1.5" fill="#ea580c" />
          {/* Stem & Leaf */}
          <path d="M 48 22 L 48 14" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
          <path d="M 48 18 Q 66 10 64 24 Q 52 24 48 18 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
        </svg>
      );

    case 'queen':
    case 'ராணி':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Purple Plush Base */}
          <path d="M 18 72 L 82 72 L 78 84 L 22 84 Z" fill="#7e22ce" stroke="#4c1d95" strokeWidth="3" />
          {/* Golden Crown */}
          <polygon points="18,72 14,32 36,52 50,22 64,52 86,32 82,72" fill="#f59e0b" stroke="#78350f" strokeWidth="4" strokeLinejoin="round" />
          {/* Crown Jewels */}
          <circle cx="14" cy="32" r="4" fill="#ef4444" />
          <circle cx="50" cy="22" r="5" fill="#3b82f6" />
          <circle cx="86" cy="32" r="4" fill="#ef4444" />
          <circle cx="36" cy="62" r="3" fill="#10b981" />
          <circle cx="50" cy="62" r="4" fill="#ef4444" />
          <circle cx="64" cy="62" r="3" fill="#10b981" />
        </svg>
      );

    case 'umbrella':
    case 'குடை':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Umbrella Canopy */}
          <path d="M 12 55 C 12 22 88 22 88 55 C 70 48 60 48 50 55 C 40 48 30 48 12 55 Z" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="4" strokeLinejoin="round" />
          <path d="M 30 51 C 36 28 50 22 50 55 C 50 22 64 28 70 51" fill="none" stroke="#ef4444" strokeWidth="3" />
          {/* Top Pin & Handle Stick */}
          <line x1="50" y1="18" x2="50" y2="22" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="55" x2="50" y2="82" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
          {/* Curved Handle */}
          <path d="M 50 82 Q 50 92 40 92 Q 32 92 34 84" fill="none" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'van':
    case 'வேன்':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          {/* Van Body */}
          <rect x="14" y="32" width="72" height="42" rx="10" fill="#f59e0b" stroke="#78350f" strokeWidth="4" />
          {/* Front Slope */}
          <path d="M 68 32 L 82 48 L 86 74" fill="#f59e0b" stroke="#78350f" strokeWidth="4" strokeLinejoin="round" />
          {/* Windows */}
          <rect x="22" y="38" width="18" height="16" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <rect x="46" y="38" width="18" height="16" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <polygon points="68,38 78,48 68,48" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          {/* Wheels */}
          <circle cx="32" cy="74" r="9" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="32" cy="74" r="4" fill="#94a3b8" />
          <circle cx="70" cy="74" r="9" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
          <circle cx="70" cy="74" r="4" fill="#94a3b8" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
          <rect x="12" y="12" width="76" height="76" rx="22" fill="#f59e0b" stroke="#78350f" strokeWidth="5" />
          <rect x="18" y="18" width="64" height="64" rx="18" fill="#fef08a" />
          <circle cx="50" cy="42" r="18" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
          <text x="50" y="50" textAnchor="middle" fill="#78350f" fontSize="20" fontWeight="900">
            {normKey ? normKey.slice(0, 3).toUpperCase() : '★'}
          </text>
          <path d="M 50 68 L 53 74 L 60 75 L 55 80 L 56 87 L 50 83 L 44 87 L 45 80 L 40 75 L 47 74 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
        </svg>
      );
  }
};
