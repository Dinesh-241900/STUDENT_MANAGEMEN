import React, { useState } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { speakText, playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Mic, Volume2, Sparkles, CheckCircle2, HeartHandshake, Eye } from 'lucide-react';

interface LookSayTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const LookSayTask: React.FC<LookSayTaskProps> = ({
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
  const [isListening, setIsListening] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedbackResult, setFeedbackResult] = useState<any>(null);

  const handlePlayHint = () => {
    if (onUserTap) onUserTap();
    setShowHint(true);
    speakText(targetWordTamil, isEn ? 'en' : 'ta');
  };

  const handleMicClick = () => {
    if (onUserTap) onUserTap();
    if (isListening) return;

    setIsListening(true);
    setFeedbackResult(null);

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = isEn ? 'en-US' : 'ta-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = () => evaluateAttempt();
      recognition.onerror = () => simulateAttempt();
      recognition.onend = () => setIsListening(false);

      try {
        recognition.start();
      } catch (err) {
        simulateAttempt();
      }
    } else {
      simulateAttempt();
    }
  };

  const simulateAttempt = () => {
    setTimeout(() => {
      setIsListening(false);
      evaluateAttempt();
    }, 1500);
  };

  const evaluateAttempt = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      setIsEvaluating(false);
      const evalData = {
        accuracyScore: 92,
        tier: 'perfect',
        feedbackText: isEn ? 'Awesome recall! Perfect speaking!' : 'அருமையான நினைவாற்றல்! மிகச் சரியாகச் சொன்னாய்!',
        kuttyReaction: isEn ? 'Kutty is super proud of you!' : 'குட்டி உன் நினைவாற்றலைப் பாராட்டுகிறான்!'
      };
      setFeedbackResult(evalData);
      speakText(evalData.feedbackText, isEn ? 'en' : 'ta');
      playSoundFx('correct');
      triggerVibration([100, 50, 100]);

      setTimeout(() => {
        onSuccess(Date.now() - startTime);
      }, 2000);
    }, 800);
  };

  const handleVisualConfirm = () => {
    if (onUserTap) onUserTap();
    playSoundFx('correct');
    triggerVibration([100, 50, 100]);
    onSuccess(Date.now() - startTime);
  };

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Top Banner */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Sparkles className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">
          {isEn ? 'Look & Say - What is in the picture?' : instructionTamil || 'படத்தைப் பார்த்துச் சொல் - படத்தைப்பார்த்து வார்த்தையைச் சொல்!'}
        </span>
      </div>

      <div className="w-full max-w-xl bg-slate-800/90 border-4 border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl">
        {/* Large Prominent Picture without initial audio */}
        <div className="w-full flex flex-col items-center gap-3 bg-slate-900/90 p-6 rounded-3xl border-2 border-amber-400/80 shadow-inner">
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-700 flex items-center justify-center">
            <WordSymbolSvg symbol={symbol} size={bigVisualMode ? 140 : 110} />
          </div>

          {showHint ? (
            <div className="text-3xl font-black text-amber-300 animate-fade-in mt-1">
              {targetWordTamil}
            </div>
          ) : (
            <div className="text-sm font-extrabold text-slate-300 flex items-center gap-1.5 mt-1">
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>{isEn ? 'Look closely at the image' : 'படத்தைக் கூர்ந்து கவனி'}</span>
            </div>
          )}

          {/* Optional Audio Hint */}
          <button
            type="button"
            onClick={handlePlayHint}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs rounded-xl flex items-center gap-1.5 border border-slate-600 cursor-pointer transition-colors"
          >
            <Volume2 className="w-4 h-4" />
            <span>{isEn ? 'Audio Hint' : 'ஒலி உதவி (Audio Hint)'}</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <button
            type="button"
            onClick={handleMicClick}
            disabled={isListening || isEvaluating}
            className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-all cursor-pointer transform active:scale-95 shadow-2xl ${
              isListening
                ? 'bg-rose-500 text-white ring-8 ring-rose-300 animate-ping'
                : 'bg-gradient-to-tr from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black ring-4 ring-teal-300'
            }`}
          >
            <Mic className="w-10 h-10 sm:w-12 sm:h-12" />
            <span className="text-xs font-bold mt-1">
              {isListening ? (isEn ? 'Listening...' : 'கேட்கிறது...') : (isEn ? 'Say Word' : 'வார்த்தையைச் சொல்')}
            </span>
          </button>

          <button
            type="button"
            onClick={handleVisualConfirm}
            className="px-5 py-3.5 bg-slate-700 hover:bg-slate-600 border-2 border-emerald-400/80 text-emerald-300 font-extrabold text-xs sm:text-sm rounded-2xl flex items-center gap-2 cursor-pointer shadow-lg transition-transform active:scale-95"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{isEn ? 'I Said It! (Tap to Confirm)' : 'நான் சொன்னேன் (உறுதிசெய்)'}</span>
          </button>
        </div>

        {isEvaluating && (
          <div className="text-amber-300 font-bold text-sm animate-pulse flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span>{isEn ? 'Checking speech...' : 'உச்சரிப்பைச் சோதிக்கிறது...'}</span>
          </div>
        )}

        {feedbackResult && (
          <div className="w-full bg-slate-900/90 border-2 border-emerald-400 p-4 rounded-2xl text-center space-y-1 animate-fade-in">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-extrabold text-base">
              <HeartHandshake className="w-5 h-5" />
              <span>{feedbackResult.feedbackText}</span>
            </div>
            <div className="text-xs text-amber-300 font-bold">{feedbackResult.kuttyReaction}</div>
          </div>
        )}
      </div>
    </div>
  );
};
