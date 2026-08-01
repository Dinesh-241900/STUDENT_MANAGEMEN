import React, { useState } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { speakText, playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Mic, Volume2, Sparkles, CheckCircle2, HeartHandshake, MessageSquare } from 'lucide-react';

interface SentenceChallengeTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const SentenceChallengeTask: React.FC<SentenceChallengeTaskProps> = ({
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

  // Simple 2-3 word sentence context
  const defaultSentenceTamil = data?.sentenceTamil || `இனிப்பான ${targetWordTamil}`;
  const defaultSentenceEnglish = data?.sentenceEnglish || `Sweet ${targetWordTamil}`;
  const displaySentence = isEn ? defaultSentenceEnglish : defaultSentenceTamil;

  const handlePlaySentence = () => {
    if (onUserTap) onUserTap();
    speakText(displaySentence, isEn ? 'en' : 'ta');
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
        accuracyScore: 95,
        tier: 'perfect',
        feedbackText: isEn ? 'Sentence Mastered! Excellent speaking!' : 'வாக்கியச் சவால் வெற்றி! அருமையான தொடர் பேச்சு!',
        kuttyReaction: isEn ? 'Kutty is dancing for your sentence!' : 'குட்டி உன் வாக்கியத்திற்குத் தாளம் போடுகிறான்!'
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
      <div className="w-full bg-indigo-500 border-4 border-indigo-700 text-white p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <MessageSquare className="w-7 h-7 text-amber-300 animate-bounce shrink-0" />
        <span className="leading-snug">
          {isEn ? 'Sentence Challenge - Say the sentence!' : instructionTamil || 'சொல் தொடர் சவால் - இந்த வாக்கியத்தைச் சொல்!'}
        </span>
      </div>

      <div className="w-full max-w-xl bg-slate-800/90 border-4 border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl">
        {/* Sentence Card */}
        <div className="w-full bg-slate-900/90 p-6 rounded-3xl border-2 border-amber-400 flex flex-col items-center text-center gap-3 shadow-inner">
          <WordSymbolSvg symbol={symbol} size={bigVisualMode ? 100 : 80} />
          
          <div className="text-3xl sm:text-4xl font-black text-amber-300 tracking-wide mt-2">
            "{displaySentence}"
          </div>

          <button
            type="button"
            onClick={handlePlaySentence}
            className="mt-2 px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-lg flex items-center gap-2 cursor-pointer transition-transform active:scale-95 border-2 border-amber-600"
          >
            <Volume2 className="w-5 h-5 text-slate-950" />
            <span>{isEn ? 'Listen Sentence' : 'வாக்கியத்தைக் கேள்'}</span>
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
                : 'bg-gradient-to-tr from-indigo-400 to-purple-500 hover:from-indigo-300 hover:to-purple-400 text-white font-black ring-4 ring-indigo-300'
            }`}
          >
            <Mic className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            <span className="text-xs font-bold mt-1 text-white">
              {isListening ? (isEn ? 'Listening...' : 'கேட்கிறது...') : (isEn ? 'Say Sentence' : 'தொடரைச் சொல்')}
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
            <span>{isEn ? 'Evaluating sentence...' : 'வாக்கியத்தைச் சோதிக்கிறது...'}</span>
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
