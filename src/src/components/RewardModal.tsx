import React, { useState } from 'react';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { playSoundFx, triggerVibration } from '../utils/speechSynth';
import { Sparkles, Trophy, Smile, Meh, Frown, ArrowRight, Video, Music } from 'lucide-react';

interface RewardModalProps {
  rewardType: 'video' | 'sticker' | 'animation' | 'music';
  wordTamil: string;
  languageTrack?: 'tamil' | 'english';
  onCompleteReward: (reaction: 'happy' | 'neutral' | 'sad') => void;
}

export const RewardModal: React.FC<RewardModalProps> = ({
  rewardType,
  wordTamil,
  languageTrack = 'tamil',
  onCompleteReward,
}) => {
  const isEn = languageTrack === 'english';
  const [selectedReaction, setSelectedReaction] = useState<'happy' | 'neutral' | 'sad' | null>(null);

  const handleSelectReaction = (react: 'happy' | 'neutral' | 'sad') => {
    setSelectedReaction(react);
    playSoundFx('click');
    triggerVibration(80);
  };

  const handleFinish = () => {
    onCompleteReward(selectedReaction || 'happy');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-xl bg-slate-900 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center gap-2 bg-amber-400 text-slate-950 px-4 py-1.5 rounded-full font-black text-sm uppercase tracking-wider">
          <Trophy className="w-5 h-5" />
          <span>{isEn ? 'Special Learning Reward' : 'சிறப்புத் தமிழ் விருது (Tamil Cultural Reward)'}</span>
        </div>

        {/* Content based on bandit selected reward category */}
        {rewardType === 'video' || rewardType === 'animation' ? (
          <div className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 flex flex-col items-center gap-3 text-center">
            <div className="w-full h-44 bg-gradient-to-tr from-amber-500/30 via-rose-500/30 to-purple-600/30 rounded-xl border border-amber-400/40 flex flex-col items-center justify-center gap-2 relative overflow-hidden">
              <Video className="w-12 h-12 text-amber-400 animate-bounce" />
              <div className="text-lg font-extrabold text-amber-300">
                {isEn ? 'Celebration Animation' : 'பொங்கல் விழா & நாட்டுப்புற நடனம்'}
              </div>
              <div className="text-xs text-slate-300 font-bold">
                {isEn ? 'Interactive Celebration Animation' : '(Pongal Festival & Folk Dance Animation)'}
              </div>
            </div>
            <p className="text-xs text-slate-300">
              {isEn ? 'Special Learning Celebration Clip' : 'தமிழ்ப் பண்பாட்டு சிறப்புக்காட்சி அசைவூட்டம்'}
            </p>
          </div>
        ) : rewardType === 'music' ? (
          <div className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 flex flex-col items-center gap-3 text-center">
            <div className="w-full h-44 bg-gradient-to-tr from-cyan-500/30 to-teal-500/30 rounded-xl border border-cyan-400/40 flex flex-col items-center justify-center gap-2">
              <Music className="w-12 h-12 text-cyan-400 animate-pulse" />
              <div className="text-lg font-extrabold text-cyan-300">
                {isEn ? 'Rhythmic Celebration Music' : 'வீணை & நாதஸ்வர இசை'}
              </div>
              <div className="text-xs text-slate-300 font-bold">
                {isEn ? 'Fun Musical Clip' : '(Classical Veena & Nadaswaram Music Clip)'}
              </div>
            </div>
          </div>
        ) : (
          /* Sticker reward */
          <div className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 flex flex-col items-center gap-3 text-center">
            <div className="p-4 bg-white/10 rounded-full border-4 border-amber-300">
              <WordSymbolSvg symbol="peacock" size={100} />
            </div>
            <div className="text-xl font-extrabold text-amber-300">
              {isEn ? 'New Sticker Unlocked!' : 'புதிய ஸ்டிக்கர் பெற்றது! (New Cultural Sticker Unlocked)'}
            </div>
          </div>
        )}

        {/* Reaction explicit feedback buttons for contextual bandit optimization */}
        <div className="w-full pt-2 border-t border-slate-800 flex flex-col items-center gap-3">
          <span className="text-xs font-bold text-slate-300 uppercase">
            {isEn ? 'Did you like this reward?' : 'இந்த விருது உங்களுக்குப் பிடித்திருந்ததா? (Did you like this reward?)'}
          </span>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleSelectReaction('happy')}
              className={`p-3 rounded-2xl border-4 transition-all flex flex-col items-center gap-1 cursor-pointer ${
                selectedReaction === 'happy'
                  ? 'border-emerald-400 bg-emerald-500/30 scale-110 ring-4 ring-emerald-300'
                  : 'border-slate-700 bg-slate-800 hover:border-emerald-400'
              }`}
            >
              <Smile className="w-8 h-8 text-emerald-400" />
              <span className="text-xs font-extrabold text-emerald-300">{isEn ? 'Happy' : 'மகிழ்ச்சி'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectReaction('neutral')}
              className={`p-3 rounded-2xl border-4 transition-all flex flex-col items-center gap-1 cursor-pointer ${
                selectedReaction === 'neutral'
                  ? 'border-amber-400 bg-amber-500/30 scale-110 ring-4 ring-amber-300'
                  : 'border-slate-700 bg-slate-800 hover:border-amber-400'
              }`}
            >
              <Meh className="w-8 h-8 text-amber-400" />
              <span className="text-xs font-extrabold text-amber-300">{isEn ? 'Okay' : 'சாதா'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectReaction('sad')}
              className={`p-3 rounded-2xl border-4 transition-all flex flex-col items-center gap-1 cursor-pointer ${
                selectedReaction === 'sad'
                  ? 'border-rose-400 bg-rose-500/30 scale-110 ring-4 ring-rose-300'
                  : 'border-slate-700 bg-slate-800 hover:border-rose-400'
              }`}
            >
              <Frown className="w-8 h-8 text-rose-400" />
              <span className="text-xs font-extrabold text-rose-300">{isEn ? 'Not so much' : 'பிடிக்கவில்லை'}</span>
            </button>
          </div>
        </div>

        {/* Continue button */}
        <button
          type="button"
          onClick={handleFinish}
          disabled={!selectedReaction}
          className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-lg rounded-2xl shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <span>அடுத்த வார்த்தைக்குப் போ (Next Word)</span>
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
