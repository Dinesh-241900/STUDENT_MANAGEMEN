import React, { useState } from 'react';
import { PROGRESSION_SENTENCES } from '../data/wordsData';
import { speakTamil, speakText, playSoundFx, triggerVibration } from '../utils/speechSynth';
import { Volume2, Sparkles, CheckCircle2, MessageSquare, BookOpen, Trophy } from 'lucide-react';
import { QuickLevelGame } from './QuickLevelGame';

interface ProgressionSentencesProps {
  languageTrack?: 'tamil' | 'english';
}

export const ProgressionSentences: React.FC<ProgressionSentencesProps> = ({
  languageTrack = 'tamil',
}) => {
  const isEn = languageTrack === 'english';
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(0);
  const [showQuickGame, setShowQuickGame] = useState(false);
  const sentence = PROGRESSION_SENTENCES[activeSentenceIndex];

  const handleSpeakSentence = () => {
    if (isEn) {
      speakText(sentence.meaningEnglish || sentence.sentenceTransliteration, 'en');
    } else {
      speakTamil(sentence.sentenceTamil);
    }
    playSoundFx('correct');
    triggerVibration([100, 50, 100]);

    // Offer quick level game after listening
    setTimeout(() => {
      setShowQuickGame(true);
    }, 1200);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 flex flex-col gap-6">
      {/* Header */}
      <div className="bg-slate-800/90 border-4 border-indigo-400 p-6 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/20 rounded-2xl border border-indigo-400">
            <BookOpen className="w-8 h-8 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-300">
              {isEn ? 'Sentence Progression Tier' : 'தமிழ் வாக்கியப் பயிற்சி (Sentence Progression Tier)'}
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              {isEn
                ? 'Combine your mastered words into simple spoken sentences'
                : 'முந்தைய வார்த்தைகளை இணைத்து எளிய தமிழ்த் தொடர்களைப் பேசுங்கள்'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowQuickGame(true)}
          className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-lg border-2 border-amber-600 flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
        >
          <Trophy className="w-5 h-5 text-slate-950" />
          <span>{isEn ? 'Sentence Game' : 'வாக்கிய விளையாட்டு'}</span>
        </button>
      </div>

      {/* Main Sentence Card */}
      <div className="bg-slate-800/90 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center gap-6 shadow-2xl text-white">
        <div className="text-xs uppercase font-extrabold text-indigo-400 tracking-wider">
          {isEn ? 'Sentence Practice' : 'தொடர் பயிற்சி'} ({activeSentenceIndex + 1} / {PROGRESSION_SENTENCES.length})
        </div>

        {/* Primary Sentence */}
        <h2 className="text-4xl sm:text-5xl font-black text-amber-300 tracking-wide">
          {isEn ? (sentence.meaningEnglish || sentence.sentenceTransliteration) : sentence.sentenceTamil}
        </h2>

        {/* Subtitle / Transliteration */}
        <div className="text-sm font-bold text-slate-300">
          {isEn ? `Phonetics: ${sentence.sentenceTransliteration}` : `(${sentence.sentenceTransliteration}) • ${sentence.meaningTamil}`}
        </div>

        {/* Audio Button */}
        <button
          type="button"
          onClick={handleSpeakSentence}
          className="px-6 py-3.5 bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-lg rounded-2xl shadow-xl flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
        >
          <Volume2 className="w-6 h-6" />
          <span>{isEn ? 'Listen & Unlock Game' : 'வாக்கியத்தைக் கேள் (Listen Sentence)'}</span>
        </button>

        {/* Parent Note Section */}
        <div className="w-full bg-slate-900/90 border-2 border-slate-700 p-4 rounded-2xl text-left space-y-1">
          <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
            <MessageSquare className="w-4 h-4" />
            <span>{isEn ? 'Parent Note' : 'பெற்றோர் குறிப்பு (Parent Note)'}</span>
          </div>
          <p className="text-xs text-slate-300">
            {isEn
              ? `Encourage your child to combine words to say "${sentence.meaningEnglish}".`
              : sentence.parentNoteTamil}
          </p>
        </div>

        {/* Sentence Navigation */}
        <div className="flex items-center gap-3 w-full pt-2">
          {PROGRESSION_SENTENCES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSentenceIndex(idx)}
              className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
                idx === activeSentenceIndex
                  ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-amber-300'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {isEn ? `Sentence ${idx + 1}` : `வாக்கியம் ${idx + 1}`}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Level Complete Game Modal */}
      {showQuickGame && (
        <QuickLevelGame
          languageTrack={languageTrack}
          categoryTitle={isEn ? 'Sentence Practice' : 'வாக்கிய பயிற்சி'}
          onComplete={() => setShowQuickGame(false)}
          onClose={() => setShowQuickGame(false)}
        />
      )}
    </div>
  );
};
