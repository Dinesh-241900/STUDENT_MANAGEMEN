import React from 'react';
import { INITIAL_STICKERS } from '../data/stickersData';
import { TOPIC_SECTIONS } from '../data/wordsData';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { Sparkles, Lock, CheckCircle2, Trophy, Award } from 'lucide-react';

interface StickerAlbumProps {
  unlockedStickerIds?: string[];
  unlockedBadgeIds?: string[];
  languageTrack?: 'tamil' | 'english';
}

export const StickerAlbum: React.FC<StickerAlbumProps> = ({
  unlockedStickerIds = ['kolam', 'peacock', 'lamp', 'mango', 'gopuram'],
  unlockedBadgeIds = ['fruits'],
  languageTrack = 'tamil',
}) => {
  const isEn = languageTrack === 'english';

  return (
    <div className="w-full max-w-5xl mx-auto p-4 flex flex-col gap-8">
      {/* Album Header */}
      <div className="bg-slate-900 border-4 border-amber-400 p-6 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-400 text-slate-950 rounded-2xl border-2 border-amber-600 shadow-lg animate-bounce">
            <Trophy className="w-8 h-8 text-slate-950" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-amber-300">
              {isEn ? 'Rewards & Badges Album' : 'வெற்றி ஆல்பம் (Rewards & Badges Album)'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-extrabold mt-1">
              {isEn
                ? 'Collected stickers and completion badges'
                : 'சேகரிக்கப்பட்ட ஸ்டிக்கர்கள் மற்றும் நிறைவு பேட்ஜ்கள்'}
            </p>
          </div>
        </div>
      </div>

      {/* SECTION COMPLETION BADGES */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xl font-black text-amber-300 border-b-2 border-slate-800 pb-2">
          <Award className="w-6 h-6 text-amber-400" />
          <span>{isEn ? 'Section Completion Badges' : 'பிரிவு நிறைவு பேட்ஜ்கள் (Section Completion Badges)'}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {TOPIC_SECTIONS.map((sec) => {
            const isUnlocked = unlockedBadgeIds.includes(sec.id);

            return (
              <div
                key={sec.id}
                className={`relative rounded-3xl p-5 flex items-center gap-4 border-4 transition-all shadow-xl ${
                  isUnlocked
                    ? 'bg-gradient-to-br from-amber-950/80 to-slate-900 border-amber-400 scale-100'
                    : 'bg-slate-900/90 border-slate-800 opacity-50 grayscale'
                }`}
              >
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${sec.colorClass} shadow-md`}>
                  <WordSymbolSvg symbol={sec.iconSymbol} size={50} />
                </div>

                <div className="flex-1">
                  <div className="text-xs uppercase font-black text-amber-400">
                    {isEn ? sec.titleEnglish : sec.titleTamil}
                  </div>
                  <div className="text-lg font-black text-amber-200">
                    {isEn ? sec.badgeTitleEnglish : sec.badgeTitleTamil}
                  </div>
                  {!isEn && (
                    <div className="text-xs text-slate-400 font-extrabold">
                      {sec.badgeTitleEnglish}
                    </div>
                  )}
                </div>

                {isUnlocked ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-400 fill-emerald-100 animate-bounce" />
                ) : (
                  <Lock className="w-6 h-6 text-slate-600" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Die-Cut Stickers Grid */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xl font-black text-rose-300 border-b-2 border-slate-800 pb-2">
          <Sparkles className="w-6 h-6 text-rose-400" />
          <span>{isEn ? 'Sticker Collection' : 'கலாச்சார ஸ்டிக்கர்கள் (Cultural Sticker Collection)'}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {INITIAL_STICKERS.map((st) => {
            const isUnlocked = unlockedStickerIds.includes(st.id);

            return (
              <div
                key={st.id}
                className={`relative rounded-3xl p-4 flex flex-col items-center justify-between gap-3 shadow-xl border-4 transition-all ${
                  isUnlocked
                    ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-rose-400/80 hover:scale-105'
                    : 'bg-slate-900/90 border-slate-700/60 opacity-50 grayscale'
                }`}
              >
                {/* White Die-Cut Outline Wrapper */}
                <div
                  className={`p-3 rounded-2xl ${
                    isUnlocked
                      ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)] border-2 border-slate-300'
                      : 'bg-slate-800 border border-slate-700'
                  }`}
                >
                  <WordSymbolSvg
                    symbol={
                      st.id === 'kolam'
                        ? 'flower'
                        : st.id === 'gopuram'
                        ? 'temple'
                        : st.id === 'dancer'
                        ? 'mother'
                        : st.id === 'pongal_pot'
                        ? 'coconut'
                        : st.id === 'garland'
                        ? 'flower'
                        : st.id === 'dosa_plate'
                        ? 'coconut'
                        : st.id
                    }
                    size={70}
                  />
                </div>

                <div className="text-center">
                  <div className="text-sm font-black text-amber-300">
                    {isEn ? (st.titleEnglish || st.titleTamil) : st.titleTamil}
                  </div>
                  <div className="text-[10px] text-slate-400 font-bold">
                    {isEn ? (st.category === 'கலை' ? 'Art' : st.category === 'இயற்கை' ? 'Nature' : st.category === 'பாரம்பரியம்' ? 'Heritage' : st.category === 'இசை' ? 'Music' : st.category === 'நடனம்' ? 'Dance' : st.category === 'திருவிழா' ? 'Festival' : st.category === 'உணவு' ? 'Food' : st.category) : st.category}
                  </div>
                </div>

                {isUnlocked ? (
                  <CheckCircle2 className="absolute top-2 right-2 w-6 h-6 text-emerald-400 fill-emerald-100" />
                ) : (
                  <Lock className="absolute top-2 right-2 w-5 h-5 text-slate-500" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
