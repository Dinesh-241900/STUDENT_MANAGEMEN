import React, { useEffect } from 'react';
import { KuttyMascot } from './KuttyMascot';
import { playSoundFx, speakTamil, speakText } from '../utils/speechSynth';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { CheckCircle2, Sparkles, Award, ArrowRight } from 'lucide-react';

interface MasteryCelebrationProps {
  wordTamil: string;
  wordTransliteration: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onContinue: () => void;
  captionsEnabled?: boolean;
}

export const MasteryCelebration: React.FC<MasteryCelebrationProps> = ({
  wordTamil,
  wordTransliteration,
  symbol,
  languageTrack = 'tamil',
  onContinue,
  captionsEnabled = true,
}) => {
  const isEn = languageTrack === 'english';
  const displayWord = isEn ? wordTransliteration : wordTamil;

  useEffect(() => {
    playSoundFx('mastery_fanfare');
    if (isEn) {
      speakText(`Awesome! You have fully mastered ${wordTransliteration}!`, 'en');
    } else {
      speakTamil(`மிக அற்புதம்! நீங்கள் ${wordTamil} வார்த்தையை முழுமையாகக் கற்றுக்கொண்டீர்கள்!`);
    }
  }, [wordTamil, isEn, wordTransliteration]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-xl bg-gradient-to-b from-slate-900 to-slate-950 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center gap-6 shadow-2xl text-white relative overflow-hidden">
        {/* Background glow burst */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent pointer-events-none" />

        {/* Top Badge Banner */}
        <div className="relative z-10 flex items-center gap-2 bg-emerald-500 text-slate-950 px-5 py-2 rounded-full font-black text-base uppercase tracking-wider shadow-lg">
          <Award className="w-6 h-6" />
          <span>{isEn ? 'Fully Mastered!' : 'முழுமையாகக் கற்றாச்சு! (Fully Mastered)'}</span>
        </div>

        {/* Soaring Kutty Mascot */}
        <div className="relative z-10">
          <KuttyMascot
            pose="soar"
            speechTextTamil={isEn ? `Awesome! "${displayWord}" is fully mastered!` : `அருமை! "${wordTamil}" வார்த்தை முழுமையாகக் கற்றுக்கொள்ளப்பட்டது!`}
            autoSpeak={false}
            size={160}
            captionsEnabled={captionsEnabled}
          />
        </div>

        {/* Word Display with Large Checkmark */}
        <div className="relative z-10 flex items-center gap-4 bg-slate-800/90 border-4 border-emerald-400 p-4 px-6 rounded-3xl shadow-xl">
          <WordSymbolSvg symbol={symbol} size={90} />
          <div className="text-left">
            <div className="text-4xl font-black text-amber-300">
              {displayWord}
            </div>
            {!isEn && (
              <div className="text-sm font-bold text-slate-300 mt-0.5">
                ({wordTransliteration})
              </div>
            )}
          </div>
          <CheckCircle2 className="w-12 h-12 text-emerald-400 fill-emerald-100 ml-2 animate-bounce" />
        </div>

        {/* Encouragement Text */}
        <p className="relative z-10 text-base font-bold text-amber-200">
          {isEn ? 'You successfully completed all 3 practice tasks!' : 'நீங்கள் 3 பயிற்சிகளையும் வெற்றிகரமாக முடித்துவிட்டீர்கள்!'}
        </p>

        {/* Continue Button */}
        <button
          type="button"
          onClick={onContinue}
          className="relative z-10 w-full py-4 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-xl rounded-2xl shadow-2xl flex items-center justify-center gap-2 cursor-pointer transform hover:scale-105 transition-transform"
        >
          <span>{isEn ? 'Claim Reward' : 'விருதைப் பெறுங்கள் (Claim Reward)'}</span>
          <ArrowRight className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
};
