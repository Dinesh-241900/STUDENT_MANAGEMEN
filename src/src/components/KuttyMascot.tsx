import React, { useEffect, useState } from 'react';
import { KuttySvg } from '../utils/svgIllustrations';
import { useKuttyVoice } from '../hooks/useKuttyVoice';
import { Volume2, Music, Sparkles } from 'lucide-react';

interface KuttyMascotProps {
  pose?: 'idle' | 'happy' | 'soar' | 'tilt' | 'dance';
  speechTextTamil?: string;
  autoSpeak?: boolean;
  size?: number;
  captionsEnabled?: boolean;
  onTap?: () => void;
}

export const KuttyMascot: React.FC<KuttyMascotProps> = ({
  pose = 'idle',
  speechTextTamil = 'வணக்கம்! நான் குட்டி!',
  autoSpeak = true,
  size = 140,
  captionsEnabled = true,
  onTap,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activePose, setActivePose] = useState<'idle' | 'happy' | 'soar' | 'tilt' | 'dance'>(pose);
  const [isDancing, setIsDancing] = useState(false);
  const { utter } = useKuttyVoice();

  useEffect(() => {
    setActivePose(pose);
  }, [pose]);

  useEffect(() => {
    if (autoSpeak && speechTextTamil) {
      handleSpeak();
    }
  }, [speechTextTamil, autoSpeak]);

  const handleSpeak = () => {
    setIsSpeaking(true);
    setActivePose(pose === 'idle' ? 'happy' : pose);

    utter(speechTextTamil, {
      onStart: () => {
        setIsSpeaking(true);
      },
      onEnd: () => {
        setIsSpeaking(false);
        if (!isDancing) setActivePose(pose);
      },
    });
  };

  const handleKuttyDanceTap = () => {
    setIsDancing(true);
    setActivePose('dance');
    utter(speechTextTamil || 'ஜாலி ஜாலி! நடனம் ஆடுவோம்!', {
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        setIsSpeaking(false);
        setIsDancing(false);
        setActivePose(pose);
      },
    });
    if (onTap) onTap();
  };

  return (
    <div className="relative inline-flex flex-col items-center group z-10">
      {/* Synchronized High-Contrast Tamil Caption Speech Bubble */}
      {speechTextTamil && captionsEnabled && (
        <div className="relative mb-2 max-w-xs sm:max-w-md bg-amber-300 border-4 border-amber-600 text-slate-950 font-black text-base sm:text-lg rounded-2xl px-4 py-2.5 shadow-xl text-center flex items-center justify-between gap-3 animate-bounce-short">
          <span className="drop-shadow-sm">{speechTextTamil}</span>
          <button
            type="button"
            onClick={handleSpeak}
            className="p-1.5 bg-slate-950 hover:bg-slate-900 text-amber-300 rounded-full transition-transform active:scale-95 cursor-pointer shrink-0 border-2 border-amber-400"
            title="Listen Kutty speak again"
          >
            <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-ping text-rose-400' : 'text-amber-300'}`} />
          </button>
          {/* Speech bubble tail */}
          <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[14px] border-t-amber-600" />
        </div>
      )}

      {/* Floating Dance Sparkles & Notes when Kutty Dances */}
      {(isDancing || activePose === 'dance' || activePose === 'happy') && (
        <div className="absolute -top-6 inset-x-0 flex justify-around pointer-events-none text-2xl animate-bounce">
          <Sparkles className="w-6 h-6 text-amber-400 animate-spin-slow" />
          <Music className="w-6 h-6 text-rose-500 animate-pulse" />
          <Sparkles className="w-6 h-6 text-teal-400 animate-spin-slow" />
        </div>
      )}

      {/* Kutty Eagle Visual - Interactive Dance & Tap */}
      <button
        type="button"
        onClick={handleKuttyDanceTap}
        className={`focus:outline-none cursor-pointer transform hover:scale-110 active:scale-95 transition-transform ${
          isDancing || activePose === 'dance' ? 'animate-bounce scale-110' : isSpeaking ? 'animate-pulse' : ''
        }`}
        title="Tap Kutty to make Kutty dance and speak!"
      >
        <KuttySvg pose={isDancing ? 'dance' : isSpeaking ? 'happy' : activePose} size={size} />
      </button>

      {/* Kutty Mascot Dance Label */}
      <button
        type="button"
        onClick={handleKuttyDanceTap}
        className="mt-1 bg-amber-400 hover:bg-amber-300 text-slate-950 border-2 border-amber-600 px-3.5 py-1 rounded-full text-xs font-black tracking-wide flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
      >
        <Music className="w-3.5 h-3.5 text-slate-950" />
        <span>குட்டி நடனம் (Dance)</span>
        {(isSpeaking || isDancing) && <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />}
      </button>
    </div>
  );
};
