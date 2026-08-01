import React, { useState } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { CheckCircle2, Sparkles, XCircle } from 'lucide-react';

interface FindItTaskProps {
  instructionTamil: string;
  data: any;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onIncorrect?: () => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const FindItTask: React.FC<FindItTaskProps> = ({
  instructionTamil,
  data,
  languageTrack = 'tamil',
  onSuccess,
  onIncorrect,
  onUserTap,
  bigVisualMode = false,
}) => {
  const isEn = languageTrack === 'english';
  const [startTime] = useState<number>(Date.now());
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleItemClick = (item: any) => {
    if (onUserTap) onUserTap();
    setSelectedItem(item.id);

    const isTarget = item.isTarget || item.id === data.targetId;

    if (isTarget) {
      playSoundFx('correct');
      triggerVibration([100, 50, 100]);
      const elapsed = Date.now() - startTime;
      onSuccess(elapsed);
    } else {
      playSoundFx('wrong');
      triggerVibration(150);
      if (onIncorrect) onIncorrect();
    }
  };

  const items = data.items || [];

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Task instruction banner with high contrast styling */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Sparkles className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">{instructionTamil}</span>
      </div>

      {/* Evenly aligned, baseline-consistent grid for options */}
      <div className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 items-stretch justify-items-stretch">
        {items.map((item: any) => {
          const isThisSelected = selectedItem === item.id;
          const isThisTarget = item.isTarget || item.id === data.targetId;
          const labelText = isEn ? (item.labelEnglish || item.labelTamil) : item.labelTamil;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item)}
              className={`relative flex flex-col items-center justify-between p-3 sm:p-4 rounded-3xl transition-all cursor-pointer shadow-lg active:scale-95 border-4 min-h-[180px] w-full ${
                bigVisualMode ? 'p-5 min-h-[220px]' : ''
              } ${
                isThisSelected && isThisTarget
                  ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 ring-8 ring-emerald-400 scale-105 z-10'
                  : isThisSelected && !isThisTarget
                  ? 'bg-rose-100 dark:bg-rose-950 border-rose-500 ring-4 ring-rose-400 scale-95'
                  : 'bg-slate-900 border-amber-400/80 hover:border-amber-300 hover:scale-105'
              }`}
            >
              {/* Centered cartoon illustration */}
              <div className="flex-1 flex items-center justify-center w-full my-2">
                <WordSymbolSvg symbol={item.symbol || item.id} size={bigVisualMode ? 100 : 75} />
              </div>

              {/* High-contrast Word Label directly below with NO TRUNCATION */}
              <div className="w-full mt-2 bg-slate-950 text-amber-300 font-extrabold text-xs sm:text-sm py-2 px-2 rounded-xl border-2 border-amber-400/80 text-center whitespace-nowrap overflow-visible leading-tight shadow-sm flex items-center justify-center">
                {labelText}
              </div>

              {/* Status Indicator Badges */}
              {isThisSelected && isThisTarget && (
                <CheckCircle2 className="absolute -top-3 -right-3 w-9 h-9 text-emerald-600 bg-white rounded-full fill-emerald-100 border-2 border-emerald-600 animate-bounce shadow-md" />
              )}
              {isThisSelected && !isThisTarget && (
                <XCircle className="absolute -top-3 -right-3 w-8 h-8 text-rose-600 bg-white rounded-full fill-rose-100 border-2 border-rose-600 shadow-md" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
