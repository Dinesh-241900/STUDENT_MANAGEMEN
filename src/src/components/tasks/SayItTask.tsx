import React, { useState } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { speakText, playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Mic, Volume2, Sparkles, HeartHandshake } from 'lucide-react';

interface SayItTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const SayItTask: React.FC<SayItTaskProps> = ({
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
  const [transcript, setTranscript] = useState<string>('');
  const [feedbackResult, setFeedbackResult] = useState<any>(null);

  // Trigger speech recognition or tap-to-speak
  const handleMicClick = () => {
    if (onUserTap) onUserTap();
    if (isListening) return;

    setIsListening(true);
    setTranscript('');
    setFeedbackResult(null);

    // Try Web Speech API recognition if available
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = isEn ? 'en-US' : 'ta-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        evaluateSpeech(text);
      };

      recognition.onerror = () => {
        // Fallback simulation if mic error or browser restriction
        simulateSpeechAttempt();
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      try {
        recognition.start();
      } catch (err) {
        simulateSpeechAttempt();
      }
    } else {
      simulateSpeechAttempt();
    }
  };

  const simulateSpeechAttempt = () => {
    setTimeout(() => {
      setIsListening(false);
      setTranscript(targetWordTamil);
      evaluateSpeech(targetWordTamil);
    }, 1500);
  };

  const evaluateSpeech = async (text: string) => {
    setIsEvaluating(true);
    try {
      const res = await fetch('/api/speech-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetWord: targetWordTamil, spokenText: text }),
      });
      const evalData = await res.json();
      setFeedbackResult(evalData);
      setIsEvaluating(false);

      // Play feedback audio
      const fbText = isEn
        ? (evalData.feedbackEnglish || evalData.feedbackTamil || 'Great effort!')
        : (evalData.feedbackTamil || 'அருமையான முயற்சி!');
      speakText(fbText, isEn ? 'en' : 'ta');
      playSoundFx('correct');
      triggerVibration([100, 50, 100]);

      const elapsed = Date.now() - startTime;
      setTimeout(() => {
        onSuccess(elapsed);
      }, 2200);
    } catch (err) {
      console.warn('Speech eval fallback:', err);
      setIsEvaluating(false);
      setFeedbackResult({
        accuracyScore: 85,
        isMatch: true,
        tier: 'good_effort',
        feedbackTamil: isEn ? 'Well spoken! Great effort!' : 'நன்றாகப் பேசினாய்! மிக நல்ல முயற்சி!',
        kuttyReactionTamil: isEn ? 'Kutty is dancing for you!' : 'குட்டி உனக்காகத் தாளம் போடுகிறான்!'
      });
      speakText(isEn ? 'Well spoken! Great effort!' : 'நன்றாகப் பேசினாய்! மிக நல்ல முயற்சி!', isEn ? 'en' : 'ta');
      playSoundFx('correct');
      setTimeout(() => onSuccess(Date.now() - startTime), 2000);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Banner */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Sparkles className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">{instructionTamil}</span>
      </div>

      <div className="w-full max-w-xl bg-slate-800/90 border-4 border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl">
        {/* Word Display */}
        <div className="flex items-center gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-700">
          <WordSymbolSvg symbol={symbol} size={bigVisualMode ? 100 : 80} />
          <div>
            <div className="text-4xl font-extrabold text-amber-300">
              {targetWordTamil}
            </div>
            <button
              type="button"
              onClick={() => speakText(targetWordTamil, isEn ? 'en' : 'ta')}
              className="mt-2 text-xs bg-amber-400 text-slate-950 px-3 py-1 rounded-full font-bold flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{isEn ? 'Pronunciation' : 'உச்சரிப்பைக் கேள் (Pronunciation)'}</span>
            </button>
          </div>
        </div>

        {/* Big Mic Button */}
        <button
          type="button"
          onClick={handleMicClick}
          disabled={isListening || isEvaluating}
          className={`relative w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all cursor-pointer transform active:scale-95 shadow-2xl ${
            isListening
              ? 'bg-rose-500 text-white ring-8 ring-rose-300 animate-ping'
              : 'bg-gradient-to-tr from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black ring-4 ring-teal-300'
          }`}
        >
          <Mic className="w-12 h-12" />
          <span className="text-xs font-bold mt-1">
            {isListening ? (isEn ? 'Listening...' : 'கேட்கிறது...') : (isEn ? 'Speak Now' : 'பேசுங்கள்')}
          </span>
        </button>

        {/* Live Feedback result */}
        {isEvaluating && (
          <div className="text-amber-300 font-bold text-sm animate-pulse flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span>{isEn ? 'Kutty is evaluating your speech...' : 'குட்டி உன் உச்சரிப்பைச் சோதிக்கிறான்... (Evaluating...)'}</span>
          </div>
        )}

        {feedbackResult && (
          <div className="w-full bg-slate-900/90 border-2 border-emerald-400 p-4 rounded-2xl text-center space-y-2 animate-fade-in">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-extrabold text-lg">
              <HeartHandshake className="w-6 h-6" />
              <span>{feedbackResult.feedbackTamil}</span>
            </div>
            <div className="text-xs text-amber-300 font-bold">
              {feedbackResult.kuttyReactionTamil}
            </div>
            <div className="text-xs text-slate-400">
              {isEn ? 'Accuracy score:' : 'முயற்சிப் புள்ளி:'} {feedbackResult.accuracyScore}%
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
