import React, { useState } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Sparkles, CheckCircle2, XCircle } from 'lucide-react';

interface OddOneOutTaskProps {
  instructionTamil: string;
  data: any;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onIncorrect?: () => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const OddOneOutTask: React.FC<OddOneOutTaskProps> = ({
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
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleOptionSelect = (opt: any) => {
    if (onUserTap) onUserTap();
    setSelectedId(opt.id);

    if (opt.isOdd) {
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

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Task instruction with High Contrast Banner */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Sparkles className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">{instructionTamil}</span>
      </div>

      {/* Grid of 4 pictures with Uniform Baseline & Sizing */}
      <div className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-4 items-stretch justify-items-stretch">
        {data.options?.map((opt: any) => {
          const isSelected = selectedId === opt.id;
          const labelText = isEn ? (opt.labelEnglish || opt.labelTamil) : opt.labelTamil;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleOptionSelect(opt)}
              className={`relative flex flex-col items-center justify-between p-3 sm:p-4 rounded-3xl transition-all cursor-pointer shadow-lg active:scale-95 border-4 min-h-[180px] w-full ${
                bigVisualMode ? 'p-5 min-h-[220px]' : ''
              } ${
                isSelected && opt.isOdd
                  ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 ring-8 ring-emerald-400 scale-105 z-10'
                  : isSelected && !opt.isOdd
                  ? 'bg-rose-100 dark:bg-rose-950 border-rose-500 ring-4 ring-rose-400 scale-95'
                  : 'bg-slate-900 border-amber-400/80 hover:border-amber-300 hover:scale-105'
              }`}
            >
              <div className="flex-1 flex items-center justify-center w-full my-2">
                <WordSymbolSvg symbol={opt.symbol || opt.id} size={bigVisualMode ? 100 : 75} />
              </div>

              <div className="w-full mt-2 bg-slate-950 text-amber-300 font-extrabold text-xs sm:text-sm py-2 px-2 rounded-xl border-2 border-amber-400/80 text-center whitespace-nowrap overflow-visible leading-tight shadow-sm flex items-center justify-center">
                {labelText}
              </div>

              {isSelected && opt.isOdd && (
                <CheckCircle2 className="absolute -top-3 -right-3 w-9 h-9 text-emerald-600 bg-white rounded-full fill-emerald-100 border-2 border-emerald-600 animate-bounce shadow-md" />
              )}
              {isSelected && !opt.isOdd && (
                <XCircle className="absolute -top-3 -right-3 w-8 h-8 text-rose-600 bg-white rounded-full fill-rose-100 border-2 border-rose-600 shadow-md" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
