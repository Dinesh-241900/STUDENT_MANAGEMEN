import React from 'react';
import { TamilWord } from '../types';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { speakTamil, speakText } from '../utils/speechSynth';
import { Volume2, Award, Sparkles, CheckCircle2 } from 'lucide-react';

interface LearnedWordsGalleryProps {
  masteredWords: TamilWord[];
  languageTrack?: 'tamil' | 'english';
  onSelectWordToPractice?: (wordId: string) => void;
}

export const LearnedWordsGallery: React.FC<LearnedWordsGalleryProps> = ({
  masteredWords,
  languageTrack = 'tamil',
  onSelectWordToPractice,
}) => {
  const isEn = languageTrack === 'english';

  return (
    <div className="w-full max-w-5xl mx-auto p-4 flex flex-col gap-6">
      {/* Title Header */}
      <div className="bg-slate-800/90 border-4 border-teal-400 p-6 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-teal-500/20 rounded-2xl border border-teal-400">
            <Award className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-300">
              {isEn ? 'My Learned Words' : 'என் கற்ற வார்த்தைகள் (My Learned Words)'}
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              {isEn
                ? `Gallery of words you have fully mastered (${masteredWords.length} words)`
                : `நீங்கள் முழுமையாகக் கற்றுத் தேர்ந்த வார்த்தைகளின் காட்சியகம் (${masteredWords.length} வார்த்தைகள்)`}
            </p>
          </div>
        </div>
      </div>

      {/* Words Grid */}
      {masteredWords.length === 0 ? (
        <div className="bg-slate-800/80 border-2 border-slate-700 rounded-3xl p-12 text-center text-slate-300 space-y-3">
          <Sparkles className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
          <div className="text-xl font-bold">
            {isEn ? 'No words learned yet!' : 'இன்னும் எந்த வார்த்தையும் கற்கப்படவில்லை!'}
          </div>
          <p className="text-sm text-slate-400">
            {isEn
              ? 'Go to the learning page to start mastering words.'
              : 'கற்றல் பக்கத்திற்குச் சென்று முதல் வார்த்தையைக் கற்றுக்கொள்ளுங்கள்.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {masteredWords.map((word) => {
            const displayTitle = isEn ? (word.wordTransliteration || word.wordTamil) : word.wordTamil;

            return (
              <div
                key={word.id}
                className="bg-slate-800/90 border-2 border-slate-700/80 hover:border-teal-400 rounded-3xl p-5 shadow-xl flex flex-col items-center justify-between gap-4 transition-all transform hover:-translate-y-1"
              >
                <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-700 flex items-center justify-center">
                  <WordSymbolSvg symbol={word.svgSymbol} size={90} />
                </div>

                <div className="text-center">
                  <div className="text-2xl font-black text-amber-300 flex items-center justify-center gap-2">
                    <span>{displayTitle}</span>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-100" />
                  </div>
                  <div className="text-xs text-slate-400 font-bold mt-0.5">
                    {isEn
                      ? (word.meaningEnglish || word.wordTransliteration)
                      : `(${word.wordTransliteration}) • ${word.meaningTamil}`}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (isEn) {
                      speakText(word.wordTransliteration || word.wordTamil, 'en');
                    } else {
                      speakTamil(word.wordTamil);
                    }
                  }}
                  className="w-full py-2 bg-slate-700 hover:bg-teal-500 text-white hover:text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isEn ? 'Listen Again' : 'மீண்டும் கேள் (Listen Again)'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
