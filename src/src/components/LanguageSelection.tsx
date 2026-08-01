import React from 'react';
import { Sparkles, Globe, Heart, Volume2, ArrowRight } from 'lucide-react';
import { KuttyMascot } from './KuttyMascot';
import { speakText, playSoundFx } from '../utils/speechSynth';

interface LanguageSelectionProps {
  onSelectLanguage: (track: 'tamil' | 'english') => void;
  activeLanguage?: 'tamil' | 'english';
}

export const LanguageSelection: React.FC<LanguageSelectionProps> = ({
  onSelectLanguage,
  activeLanguage = 'tamil',
}) => {
  const handleSelect = (track: 'tamil' | 'english') => {
    playSoundFx('click');
    if (track === 'tamil') {
      speakText('வணக்கம்! தமிழை மகிழ்வோடு கற்போம்!', 'ta');
    } else {
      speakText("Hello! Let's learn English together with fun!", 'en');
    }
    onSelectLanguage(track);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8 p-4 sm:p-8 animate-fadeIn">
      {/* Kutty Mascot Top Greeting */}
      <div className="w-full bg-slate-900 border-4 border-amber-400 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <KuttyMascot
            emotion="happy"
            speechText="மொழியைத் தேர்ந்தெடுங்கள்! / Choose your learning language!"
            size="md"
          />
          <div>
            <div className="text-xs uppercase font-extrabold text-amber-400 tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Language Track Selection</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-amber-300 mt-1">
              எந்த மொழியில் கற்கலாம்?
            </h1>
            <p className="text-sm font-extrabold text-slate-200 mt-1">
              Which language would you like to learn today?
            </p>
          </div>
        </div>
      </div>

      {/* Two Large Interactive Language Cards */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tamil Track Card */}
        <button
          type="button"
          onClick={() => handleSelect('tamil')}
          className={`group relative rounded-3xl p-8 transition-all duration-300 shadow-2xl border-4 text-left cursor-pointer flex flex-col justify-between gap-6 bg-slate-900 ${
            activeLanguage === 'tamil'
              ? 'border-amber-400 ring-8 ring-amber-400/40 scale-[1.03] z-10'
              : 'border-slate-800 hover:border-amber-400 hover:scale-[1.02]'
          }`}
        >
          {/* Top Banner & Cultural Icon */}
          <div className="flex items-start justify-between gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-amber-600 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform">
              🌸
            </div>
            <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/50 rounded-full text-xs font-black uppercase tracking-wider">
              தமிழ் பாட்டை
            </span>
          </div>

          {/* Titles & Description */}
          <div>
            <h2 className="text-4xl font-black text-amber-300 flex items-center gap-3">
              <span>தமிழ்</span>
              <span className="text-xl font-bold text-slate-300">(Tamil)</span>
            </h2>
            <p className="text-sm font-extrabold text-slate-200 mt-3 leading-relaxed">
              உயிர் எழுத்துக்கள், மெய் எழுத்துக்கள், தமிழ் சொற்கள் மற்றும் பண்பாட்டு பரிசுகளோடு மகிழ்வோடு கற்போம்!
            </p>
          </div>

          {/* Features Checklist */}
          <div className="bg-slate-950 p-4 rounded-2xl border-2 border-slate-800 space-y-2 text-xs font-bold text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>12 உயிர் & 18 மெய் எழுத்துக்கள்</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>பழங்கள், விலங்குகள், குடும்பச் சொற்கள்</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>தமிழ் கலாச்சாரப் பொங்கல் கொண்டாட்டங்கள்</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-lg rounded-2xl shadow-xl flex items-center justify-center gap-3 group-hover:brightness-110 transition-all border-2 border-amber-600">
            <span>தமிழைத் தேர்ந்தெடு (Select Tamil)</span>
            <ArrowRight className="w-6 h-6 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* English Track Card */}
        <button
          type="button"
          onClick={() => handleSelect('english')}
          className={`group relative rounded-3xl p-8 transition-all duration-300 shadow-2xl border-4 text-left cursor-pointer flex flex-col justify-between gap-6 bg-slate-900 ${
            activeLanguage === 'english'
              ? 'border-sky-400 ring-8 ring-sky-400/40 scale-[1.03] z-10'
              : 'border-slate-800 hover:border-sky-400 hover:scale-[1.02]'
          }`}
        >
          {/* Top Banner & Alphabet Icon */}
          <div className="flex items-start justify-between gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 border-2 border-sky-600 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform">
              🔤
            </div>
            <span className="px-3 py-1 bg-sky-400/20 text-sky-300 border border-sky-400/50 rounded-full text-xs font-black uppercase tracking-wider">
              English Track
            </span>
          </div>

          {/* Titles & Description */}
          <div>
            <h2 className="text-4xl font-black text-sky-300 flex items-center gap-3">
              <span>English</span>
              <span className="text-xl font-bold text-slate-300">(ஆங்கிலம்)</span>
            </h2>
            <p className="text-sm font-extrabold text-slate-200 mt-3 leading-relaxed">
              Learn English Alphabet A-Z, foundational vocabulary, speech practice, and friendly mini-games with Kutty!
            </p>
          </div>

          {/* Features Checklist */}
          <div className="bg-slate-950 p-4 rounded-2xl border-2 border-slate-800 space-y-2 text-xs font-bold text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>English Alphabet (A-Z) in 5 groups</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>Fruits, Animals, Places, Colors & Family</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>Same Tamil cultural reward stickers & videos</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full py-4 bg-gradient-to-r from-sky-400 to-blue-600 text-slate-950 font-black text-lg rounded-2xl shadow-xl flex items-center justify-center gap-3 group-hover:brightness-110 transition-all border-2 border-sky-600">
            <span>Select English Track</span>
            <ArrowRight className="w-6 h-6 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </div>

      <div className="text-xs text-center font-bold text-slate-400">
        💡 Note: You can easily switch between Tamil and English anytime from the top bar or settings menu. Both tracks keep separate progress!
      </div>
    </div>
  );
};
