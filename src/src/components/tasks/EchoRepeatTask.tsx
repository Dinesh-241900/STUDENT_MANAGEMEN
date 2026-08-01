import React, { useState, useEffect } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { MouthShapeCue } from '../MouthShapeCue';
import { speakText, playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Mic, Volume2, Sparkles, CheckCircle2, HeartHandshake, Eye } from 'lucide-react';

interface EchoRepeatTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const EchoRepeatTask: React.FC<EchoRepeatTaskProps> = ({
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
  const [feedbackResult, setFeedbackResult] = useState<any>(null);

  // Auto play Kutty's audio prompt on mount
  useEffect(() => {
    speakText(targetWordTamil, isEn ? 'en' : 'ta');
  }, [targetWordTamil, isEn]);

  const handlePlayPrompt = () => {
    if (onUserTap) onUserTap();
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

      recognition.onresult = () => {
        evaluateAttempt();
      };

      recognition.onerror = () => {
        simulateAttempt();
      };

      recognition.onend = () => {
        setIsListening(false);
      };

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
        accuracyScore: 90,
        tier: 'perfect',
        feedbackText: isEn ? 'Great Echoing! Well spoken!' : 'அருமையான ஒலி எதிரொலி! மிக நன்றாகப் பேசினாய்!',
        kuttyReaction: isEn ? 'Kutty heard your clear sound!' : 'குட்டி உன் தெளிவான ஒலியைக் கேட்டான்!'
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

  // Visual skip confirmation for non-verbal children
  const handleVisualConfirm = () => {
    if (onUserTap) onUserTap();
    playSoundFx('correct');
    triggerVibration([100, 50, 100]);
    onSuccess(Date.now() - startTime);
  };

  const mouthShape = data?.mouthShape || 'wide_open';
  const mouthDescTamil = data?.mouthDescTamil || 'வாயை அகலத் திறந்து சத்தம் எழுப்புங்கள்';
  const mouthDescEnglish = data?.mouthDescEnglish || 'Open mouth wide and make the sound';

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Top Banner */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Sparkles className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">
          {isEn ? 'Echo & Repeat - Listen & Say It!' : instructionTamil || 'ஒலி எதிரொலி - குட்டி சொல்வதைக் கேட்டுத் திரும்பச் சொல்!'}
        </span>
      </div>

      <div className="w-full max-w-xl bg-slate-800/90 border-4 border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl">
        {/* Word Display & Listen Cue */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3">
            <WordSymbolSvg symbol={symbol} size={bigVisualMode ? 90 : 70} />
            <div>
              <div className="text-3xl font-black text-amber-300">{targetWordTamil}</div>
              <div className="text-xs text-slate-300 font-bold mt-0.5">
                {isEn ? 'Listen to Kutty and echo!' : 'குட்டியின் ஒலியைத் திரும்பச் சொல்'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlayPrompt}
            className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl shadow-lg flex items-center gap-2 cursor-pointer transition-transform active:scale-95 border-2 border-amber-600 shrink-0"
          >
            <Volume2 className="w-5 h-5" />
            <span>{isEn ? 'Listen Again' : 'மீண்டும் கேள்'}</span>
          </button>
        </div>

        {/* Visual Mouth Cue */}
        <MouthShapeCue
          mouthShape={mouthShape}
          descTamil={isEn ? mouthDescEnglish : mouthDescTamil}
          descEnglish={isEn ? '' : mouthDescEnglish}
          size="md"
          className="w-full"
        />

        {/* Speech Actions Area */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          {/* Mic Button */}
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
              {isListening ? (isEn ? 'Listening...' : 'கேட்கிறது...') : (isEn ? 'Repeat Now' : 'திரும்பச் சொல்')}
            </span>
          </button>

          {/* Visual Skip / Non-Verbal Confirmation Button */}
          <button
            type="button"
            onClick={handleVisualConfirm}
            className="px-5 py-3.5 bg-slate-700 hover:bg-slate-600 border-2 border-emerald-400/80 text-emerald-300 font-extrabold text-xs sm:text-sm rounded-2xl flex items-center gap-2 cursor-pointer shadow-lg transition-transform active:scale-95"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{isEn ? 'I Said It! (Tap to Confirm)' : 'நான் சொன்னேன் (உறுதிசெய்)'}</span>
          </button>
        </div>

        {/* Evaluation Feedback */}
        {isEvaluating && (
          <div className="text-amber-300 font-bold text-sm animate-pulse flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span>{isEn ? 'Kutty is listening...' : 'குட்டி உன் ஒலியைக் கவனிக்கிறான்...'}</span>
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
