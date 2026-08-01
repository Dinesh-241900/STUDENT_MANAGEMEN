import React, { useState, useEffect } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { speakText, playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Volume2, CheckCircle2, Sparkles, XCircle } from 'lucide-react';

interface MatchSoundTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onIncorrect?: () => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const MatchSoundTask: React.FC<MatchSoundTaskProps> = ({
  instructionTamil,
  data,
  targetWordTamil,
  languageTrack = 'tamil',
  onSuccess,
  onIncorrect,
  onUserTap,
  bigVisualMode = false,
}) => {
  const isEn = languageTrack === 'english';
  const [startTime] = useState<number>(Date.now());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    playTargetAudio();
  }, [targetWordTamil]);

  const playTargetAudio = () => {
    if (onUserTap) onUserTap();
    setIsPlayingAudio(true);
    speakText(targetWordTamil, isEn ? 'en' : 'ta', {
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
    });
  };

  const handleOptionSelect = (option: any) => {
    if (onUserTap) onUserTap();
    setSelectedId(option.id);

    if (option.id === data.targetId) {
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
      {/* Audio Cue Button Banner with High Contrast */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-2 font-black text-lg sm:text-2xl">
          <Sparkles className="w-7 h-7 text-amber-950 shrink-0" />
          <span className="leading-snug">{instructionTamil}</span>
        </div>
        <button
          type="button"
          onClick={playTargetAudio}
          className="px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-amber-300 font-extrabold rounded-xl shadow-lg transition-transform active:scale-95 flex items-center gap-2 cursor-pointer border-2 border-amber-400 shrink-0"
        >
          <Volume2 className={`w-6 h-6 ${isPlayingAudio ? 'animate-bounce text-rose-400' : ''}`} />
          <span>{isEn ? 'Listen Sound' : 'ஒலியைக் கேள் (Listen)'}</span>
        </button>
      </div>

      {/* Choices Grid with Uniform Sizing & Baseline Alignment */}
      <div className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-4 items-stretch justify-items-stretch">
        {data.options?.map((opt: any) => {
          const isSelected = selectedId === opt.id;
          const isTarget = opt.id === data.targetId;
          const labelText = isEn ? (opt.labelEnglish || opt.labelTamil) : opt.labelTamil;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleOptionSelect(opt)}
              className={`relative flex flex-col items-center justify-between p-3 sm:p-4 rounded-3xl transition-all cursor-pointer shadow-lg active:scale-95 border-4 min-h-[180px] w-full ${
                bigVisualMode ? 'p-5 min-h-[220px]' : ''
              } ${
                isSelected && isTarget
                  ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 ring-8 ring-emerald-400 scale-105 z-10'
                  : isSelected && !isTarget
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

              {isSelected && isTarget && (
                <CheckCircle2 className="absolute -top-3 -right-3 w-9 h-9 text-emerald-600 bg-white rounded-full fill-emerald-100 border-2 border-emerald-600 animate-bounce shadow-md" />
              )}
              {isSelected && !isTarget && (
                <XCircle className="absolute -top-3 -right-3 w-8 h-8 text-rose-600 bg-white rounded-full fill-rose-100 border-2 border-rose-600 shadow-md" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
