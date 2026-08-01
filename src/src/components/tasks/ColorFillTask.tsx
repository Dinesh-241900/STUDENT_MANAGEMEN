import React, { useState } from 'react';
import { Palette, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { speakText, playSoundFx, triggerVibration } from '../../utils/speechSynth';

interface ColorFillTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

interface ColorOption {
  id: string;
  nameTamil: string;
  nameEnglish: string;
  hex: string;
}

const COLOR_PALETTE: ColorOption[] = [
  { id: 'red', nameTamil: 'சிவப்பு', nameEnglish: 'Red', hex: '#ef4444' },
  { id: 'green', nameTamil: 'பச்சை', nameEnglish: 'Green', hex: '#22c55e' },
  { id: 'yellow', nameTamil: 'மஞ்சள்', nameEnglish: 'Yellow', hex: '#eab308' },
  { id: 'orange', nameTamil: 'ஆரஞ்சு', nameEnglish: 'Orange', hex: '#f97316' },
  { id: 'pink', nameTamil: 'இளஞ்சிவப்பு', nameEnglish: 'Pink', hex: '#ec4899' },
  { id: 'brown', nameTamil: 'பழுப்பு', nameEnglish: 'Brown', hex: '#78350f' },
  { id: 'blue', nameTamil: 'நீலம்', nameEnglish: 'Blue', hex: '#3b82f6' },
];

export const ColorFillTask: React.FC<ColorFillTaskProps> = ({
  instructionTamil,
  data,
  targetWordTamil,
  symbol,
  languageTrack = 'tamil',
  onSuccess,
  onUserTap,
  bigVisualMode = false,
}) => {
  const isEn = languageTrack === 'english';
  const [startTime] = useState<number>(Date.now());
  const [selectedColor, setSelectedColor] = useState<ColorOption>(COLOR_PALETTE[0]);
  
  // Track filled regions: regionId -> hex
  const [filledRegions, setFilledRegions] = useState<{ [regionId: string]: string }>({});
  const [isCompleted, setIsCompleted] = useState(false);

  // Determine object type based on symbol or data
  const objectType = symbol || 'mango';

  const handleSelectColor = (color: ColorOption) => {
    if (onUserTap) onUserTap();
    setSelectedColor(color);
    playSoundFx('click');
    speakText(isEn ? color.nameEnglish : color.nameTamil, isEn ? 'en' : 'ta');
  };

  const handleFillRegion = (regionId: string) => {
    if (onUserTap) onUserTap();
    if (isCompleted) return;

    playSoundFx('click');
    triggerVibration([50]);

    const updated = { ...filledRegions, [regionId]: selectedColor.hex };
    setFilledRegions(updated);

    // Check if both or all required regions are filled (usually 2-3 regions per object)
    const totalRequiredRegions = 2;
    if (Object.keys(updated).length >= totalRequiredRegions && !isCompleted) {
      setIsCompleted(true);
      playSoundFx('correct');
      triggerVibration([100, 50, 100]);
      speakText(isEn ? 'Beautiful coloring! Task complete!' : 'அழகான வண்ணம்! பயிற்சி முடிந்தது!', isEn ? 'en' : 'ta');
      
      setTimeout(() => {
        onSuccess(Date.now() - startTime);
      }, 1800);
    }
  };

  // Render SVG outline with fillable regions
  const renderFillableSvg = () => {
    const mainFill = filledRegions['main'] || '#334155'; // default dark fill outline
    const secondaryFill = filledRegions['secondary'] || '#334155';

    if (objectType.includes('ice') || objectType.includes('cream')) {
      return (
        <svg width="220" height="220" viewBox="0 0 200 200" className="cursor-pointer">
          {/* Cone Region */}
          <path
            d="M 60 110 L 100 185 L 140 110 Z"
            fill={filledRegions['cone'] || '#334155'}
            stroke="#fbbf24"
            strokeWidth="6"
            strokeLinejoin="round"
            onClick={() => handleFillRegion('cone')}
            className="hover:opacity-90 transition-opacity"
          />
          {/* Cone grid pattern lines */}
          <line x1="75" y1="135" x2="125" y2="135" stroke="#fbbf24" strokeWidth="3" opacity="0.6" />
          <line x1="85" y1="160" x2="115" y2="160" stroke="#fbbf24" strokeWidth="3" opacity="0.6" />

          {/* Ice Cream Scoop Region */}
          <path
            d="M 50 110 C 35 70 65 30 100 30 C 135 30 165 70 150 110 C 135 125 115 110 100 120 C 85 110 65 125 50 110 Z"
            fill={filledRegions['main'] || '#334155'}
            stroke="#fbbf24"
            strokeWidth="6"
            onClick={() => handleFillRegion('main')}
            className="hover:opacity-90 transition-opacity"
          />
        </svg>
      );
    }

    if (objectType.includes('flower') || objectType.includes('poo')) {
      return (
        <svg width="220" height="220" viewBox="0 0 200 200" className="cursor-pointer">
          {/* Stem & Leaf */}
          <path d="M 100 120 L 100 185" stroke="#22c55e" strokeWidth="10" strokeLinecap="round" />
          <path
            d="M 100 150 Q 130 140 140 160 Q 115 165 100 150 Z"
            fill={secondaryFill}
            stroke="#fbbf24"
            strokeWidth="4"
            onClick={() => handleFillRegion('secondary')}
          />
          {/* Petals */}
          <circle cx="100" cy="70" r="30" fill={mainFill} stroke="#fbbf24" strokeWidth="5" onClick={() => handleFillRegion('main')} />
          <circle cx="65" cy="100" r="30" fill={mainFill} stroke="#fbbf24" strokeWidth="5" onClick={() => handleFillRegion('main')} />
          <circle cx="135" cy="100" r="30" fill={mainFill} stroke="#fbbf24" strokeWidth="5" onClick={() => handleFillRegion('main')} />
          <circle cx="100" cy="130" r="30" fill={mainFill} stroke="#fbbf24" strokeWidth="5" onClick={() => handleFillRegion('main')} />
          {/* Center */}
          <circle cx="100" cy="100" r="22" fill={secondaryFill} stroke="#ffffff" strokeWidth="4" onClick={() => handleFillRegion('secondary')} />
        </svg>
      );
    }

    // Default Mango / Fruit Outline
    return (
      <svg width="220" height="220" viewBox="0 0 200 200" className="cursor-pointer">
        {/* Leaf Region */}
        <path
          d="M 100 40 Q 130 15 145 35 Q 120 45 100 40 Z"
          fill={secondaryFill}
          stroke="#fbbf24"
          strokeWidth="5"
          onClick={() => handleFillRegion('secondary')}
          className="hover:opacity-90 transition-opacity"
        />
        {/* Fruit Body Region */}
        <path
          d="M 100 42 Q 165 45 155 125 Q 140 180 85 170 Q 40 140 60 90 Q 75 40 100 42 Z"
          fill={mainFill}
          stroke="#fbbf24"
          strokeWidth="6"
          onClick={() => handleFillRegion('main')}
          className="hover:opacity-90 transition-opacity"
        />
      </svg>
    );
  };

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Banner */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Palette className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">
          {isEn ? 'Color Fill - Color the Picture!' : instructionTamil || 'வண்ணம் தீட்டு - படத்தில் வண்ணம் நிரப்புங்கள்!'}
        </span>
      </div>

      <div className="w-full max-w-xl bg-slate-800/90 border-4 border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl">
        {/* Main Canvas Area */}
        <div className="w-full flex flex-col items-center justify-center p-6 bg-slate-950 rounded-3xl border-2 border-amber-400/80 shadow-inner relative">
          <div className="text-xs font-black text-amber-300 uppercase tracking-wider mb-2">
            {isEn ? 'Tap a color below, then tap a section to fill!' : 'வண்ணத்தைத் தொட்டு, படத்தில் நிரப்புங்கள்!'}
          </div>

          {renderFillableSvg()}

          {isCompleted && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center gap-3 animate-fade-in">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 fill-emerald-100 animate-bounce" />
              <div className="text-2xl font-black text-amber-300">
                {isEn ? 'Coloring Complete!' : 'வண்ணம் தீட்டியாச்சு!'}
              </div>
            </div>
          )}
        </div>

        {/* Color Palette Swatches */}
        <div className="w-full flex flex-col items-center gap-2">
          <div className="text-xs font-bold text-slate-300">
            {isEn ? 'Selected Color:' : 'தேர்ந்தெடுக்கப்பட்ட வண்ணம்:'}{' '}
            <span className="font-extrabold text-amber-300">
              {isEn ? selectedColor.nameEnglish : selectedColor.nameTamil}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {COLOR_PALETTE.map((color) => {
              const isSelected = selectedColor.id === color.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => handleSelectColor(color)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-transform cursor-pointer active:scale-95 ${
                    isSelected
                      ? 'border-white ring-4 ring-amber-400 scale-110 bg-slate-900'
                      : 'border-slate-700 bg-slate-900/60 hover:scale-105'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-full border-2 border-white/80 shadow-md"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-[11px] font-extrabold text-slate-200">
                    {isEn ? color.nameEnglish : color.nameTamil}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
