import React, { useState, useEffect } from 'react';
import { playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Sparkles, CheckCircle2, Music } from 'lucide-react';

interface RhythmTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const RhythmTask: React.FC<RhythmTaskProps> = ({
  instructionTamil,
  data,
  targetWordTamil,
  languageTrack = 'tamil',
  onSuccess,
  onUserTap,
  bigVisualMode = false,
}) => {
  const isEn = languageTrack === 'english';
  const [startTime] = useState<number>(Date.now());
  const syllables: string[] = data.syllables || [targetWordTamil];
  const [activeSyllableIdx, setActiveSyllableIdx] = useState<number | null>(null);
  const [userTappedSyllables, setUserTappedSyllables] = useState<number[]>([]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // Play visual rhythm pulse guide
  const playRhythmGuide = () => {
    if (onUserTap) onUserTap();
    setIsAutoPlaying(true);
    syllables.forEach((s, idx) => {
      setTimeout(() => {
        setActiveSyllableIdx(idx);
        playSoundFx('rhythm_beat');
        triggerVibration([100]);
        if (idx === syllables.length - 1) {
          setTimeout(() => {
            setActiveSyllableIdx(null);
            setIsAutoPlaying(false);
          }, 600);
        }
      }, idx * 700);
    });
  };

  useEffect(() => {
    playRhythmGuide();
  }, [targetWordTamil]);

  const handleSyllableTap = (index: number) => {
    if (onUserTap) onUserTap();
    if (userTappedSyllables.includes(index)) return;

    playSoundFx('rhythm_beat');
    triggerVibration([120]);
    const updated = [...userTappedSyllables, index];
    setUserTappedSyllables(updated);

    if (updated.length === syllables.length) {
      triggerVibration([100, 50, 100, 50, 150]);
      const elapsed = Date.now() - startTime;
      onSuccess(elapsed);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* Task instruction */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-2 font-black text-lg sm:text-2xl">
          <Sparkles className="w-7 h-7 text-amber-950 shrink-0" />
          <span className="leading-snug">{instructionTamil}</span>
        </div>
        <button
          type="button"
          onClick={playRhythmGuide}
          disabled={isAutoPlaying}
          className="px-4 py-2 bg-slate-950 hover:bg-slate-900 text-amber-300 font-extrabold rounded-xl shadow-lg transition-transform active:scale-95 flex items-center gap-2 cursor-pointer border-2 border-amber-400 disabled:opacity-50 shrink-0"
        >
          <Music className={`w-5 h-5 ${isAutoPlaying ? 'animate-bounce text-rose-400' : ''}`} />
          <span>{isEn ? 'Hear Rhythm' : 'தாளத்தைக் கேள் (Hear Rhythm)'}</span>
        </button>
      </div>

      {/* Syllables Rhythm Pulse Stage */}
      <div className="w-full max-w-2xl bg-slate-800/90 border-4 border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl">
        <div className="text-sm font-bold text-slate-300 uppercase tracking-wider">
          {isEn ? 'Vibrating Syllable Rhythm' : 'தாள ஒத்தியைவு (Vibrating Syllable Rhythm)'}
        </div>

        {/* Pulsing Light Bar / Visual Rhythm Cue */}
        <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-700 flex">
          {syllables.map((_, i) => (
            <div
              key={i}
              className={`flex-1 h-full transition-all duration-300 ${
                activeSyllableIdx === i || userTappedSyllables.includes(i)
                  ? 'bg-gradient-to-r from-teal-400 to-amber-400 shadow-[0_0_15px_rgba(45,212,191,0.8)]'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        {/* Syllables Tap Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-2">
          {syllables.map((syllable, idx) => {
            const isPulseActive = activeSyllableIdx === idx;
            const isUserTapped = userTappedSyllables.includes(idx);

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSyllableTap(idx)}
                className={`relative px-6 sm:px-8 py-5 sm:py-6 rounded-3xl text-3xl sm:text-4xl font-black transition-all transform cursor-pointer ${
                  isPulseActive || isUserTapped
                    ? 'bg-amber-400 text-slate-950 ring-8 ring-amber-300 scale-110 shadow-xl'
                    : 'bg-slate-900 text-teal-300 border-4 border-teal-500/60 hover:border-amber-400 hover:scale-105'
                }`}
              >
                <span>{syllable}</span>

                {isUserTapped && (
                  <CheckCircle2 className="absolute -top-3 -right-3 w-8 h-8 text-emerald-400 fill-emerald-100" />
                )}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-amber-300 font-bold bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30 text-center">
          {isEn
            ? 'Feel the vibration and tap along with the rhythm!'
            : 'கையடக்கத் தொடுதிரையில் அதிர்வை உணர்ந்து தாளத்தைத் தொடுங்கள்'}
        </p>
      </div>
    </div>
  );
};
