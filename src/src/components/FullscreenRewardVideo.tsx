import React, { useState, useEffect, useRef } from 'react';
import { KuttyMascot } from './KuttyMascot';
import { Sparkles, Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, X, Trophy, Star, Award, Heart } from 'lucide-react';
import { playSoundFx, speakText } from '../utils/speechSynth';
import { ConfettiCelebration } from './ConfettiCelebration';

interface FullscreenRewardVideoProps {
  points: number;
  languageTrack?: 'tamil' | 'english';
  onClose: () => void;
}

export const FullscreenRewardVideo: React.FC<FullscreenRewardVideoProps> = ({
  points = 40,
  languageTrack = 'tamil',
  onClose,
}) => {
  const isEn = languageTrack === 'english';
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(true);

  // Play celebration audio and voice announcement on mount
  useEffect(() => {
    playSoundFx('victory');

    const celebrationText = isEn
      ? `Awesome! You reached ${points} points! Keep going! You are amazing!`
      : `அற்புதம்! நீ ${points} புள்ளிகள் பெற்றுவிட்டாய்! தொடர்ந்து முன்னேறு! நீ மிகச் சிறந்தவன்!`;

    speakText(celebrationText, isEn ? 'en' : 'ta');

    // Auto progress simulation for video playback (10 second loop)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [points, isEn]);

  const handleReplay = () => {
    setProgress(0);
    setIsPlaying(true);
    setShowConfetti(true);
    playSoundFx('victory');
    const celebrationText = isEn
      ? 'Keep going! You are amazing!'
      : 'தொடர்ந்து முன்னேறு! நீ மிகச் சிறந்தவன்!';
    speakText(celebrationText, isEn ? 'en' : 'ta');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-between p-2 sm:p-6 animate-fade-in text-white overflow-hidden select-none">
      {/* Confetti Explosion */}
      {showConfetti && <ConfettiCelebration durationMs={5000} />}

      {/* Top Header Controls Bar */}
      <div className="w-full max-w-5xl flex items-center justify-between bg-slate-900/90 border-2 border-amber-400/80 rounded-2xl p-3 shadow-2xl backdrop-blur-md z-20">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md">
            <Trophy className="w-5 h-5 text-slate-950 animate-bounce" />
            <span>{isEn ? '40 POINTS MILESTONE VIDEO' : '40 புள்ளிகள் சாதனை வீடியோ'}</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-amber-300 text-xs font-extrabold bg-amber-400/10 px-3 py-1.5 rounded-xl border border-amber-400/40">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>{points} {isEn ? 'Total Points Earned!' : 'மொத்த புள்ளிகள்!'}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-600 transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
        >
          <X className="w-5 h-5 text-rose-400" />
          <span className="hidden sm:inline">{isEn ? 'Close Video' : 'வீடியோவை மூடு'}</span>
        </button>
      </div>

      {/* Main Video Screen Container (Mimics the mascot video card) */}
      <div className="relative w-full max-w-4xl aspect-[16/10] sm:aspect-[16/9] bg-gradient-to-b from-sky-300 via-sky-200 to-emerald-300 border-8 border-amber-400 rounded-3xl shadow-[0_0_50px_rgba(251,191,36,0.3)] my-2 overflow-hidden flex flex-col justify-between items-center z-10">
        
        {/* Animated Sky Elements */}
        <div className="absolute top-4 left-6 flex items-center gap-2 animate-pulse">
          <div className="w-16 h-16 rounded-full bg-amber-300 border-4 border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.8)] flex items-center justify-center text-2xl">
            ☀️
          </div>
          <span className="text-amber-800 font-extrabold text-xs opacity-80">
            {isEn ? 'Sunny Days!' : 'பிரகாசமான நாள்!'}
          </span>
        </div>

        {/* Fluffy Clouds & Rainbow Stars */}
        <div className="absolute top-6 right-8 flex items-center gap-3">
          <div className="text-3xl animate-bounce">☁️</div>
          <div className="text-2xl animate-pulse">⭐</div>
          <div className="text-3xl animate-bounce delay-300">🌈</div>
        </div>

        {/* Top Video Ribbon Banner */}
        <div className="mt-4 sm:mt-6 z-10 px-6 py-2 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 border-4 border-amber-600 rounded-2xl shadow-xl transform -rotate-1">
          <p className="text-slate-950 font-black text-sm sm:text-xl uppercase tracking-widest text-center flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-slate-950" />
            <span>YOU CAN DO IT!</span>
            <Sparkles className="w-5 h-5 text-slate-950" />
          </p>
        </div>

        {/* Kutty Mascot Center Video Scene */}
        <div className="relative z-10 flex flex-col items-center my-auto transform transition-transform hover:scale-105 duration-300">
          <div className="relative">
            <KuttyMascot
              pose="happy"
              size={180}
              speechTextTamil={isEn ? 'KEEP GOING! YOU ARE AMAZING!' : 'தொடர்ந்து முன்னேறு! நீ மிகச் சிறந்தவன்!'}
              autoSpeak={false}
              captionsEnabled={true}
            />
            {/* Sparkle aura around Kutty */}
            <div className="absolute -inset-4 bg-amber-300/20 rounded-full blur-xl -z-10 animate-ping" />
          </div>

          {/* Inspirational Message Title */}
          <div className="mt-2 text-center bg-slate-900/85 border-2 border-amber-400/80 px-6 py-3 rounded-2xl shadow-2xl backdrop-blur-md">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-amber-300 uppercase drop-shadow-md">
              KEEP GOING! YOU ARE AMAZING!
            </h1>
            <p className="text-sm sm:text-lg font-extrabold text-amber-100 mt-0.5">
              {isEn ? '🎉 40 Points Milestone Victory! 🎉' : '🎉 40 புள்ளிகள் சாதனை வெற்றி! 🎉'}
            </p>
          </div>
        </div>

        {/* Rolling Green Hills & Flower Field Background */}
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-emerald-600 via-emerald-500 to-transparent flex items-end justify-between px-8 pb-3 pointer-events-none">
          <div className="text-2xl">🌸 🌼 🌻</div>
          <div className="text-3xl animate-bounce">🦋</div>
          <div className="text-2xl">🌷 🌺 🌸</div>
        </div>

        {/* Video Player Progress Bar Overlay */}
        <div className="w-full bg-slate-900/90 border-t-2 border-amber-400/60 p-3 flex flex-col gap-2 z-20 backdrop-blur-md">
          {/* Timeline Bar */}
          <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-700 relative cursor-pointer">
            <div
              className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 h-full transition-all duration-100 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl border border-slate-700 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-xl border border-slate-700 cursor-pointer flex items-center gap-1"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isEn ? 'Replay' : 'மீண்டும் இயக்கு'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-5 h-5 text-rose-400" /> : <Volume2 className="w-5 h-5 text-emerald-400" />}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-amber-300 font-mono">00:10 / 00:10</span>
              <span className="px-2 py-1 bg-amber-400 text-slate-950 font-black text-[10px] uppercase rounded-md">
                HD VIDEO
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="w-full max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/90 border-2 border-amber-400/80 p-4 rounded-2xl shadow-2xl z-20">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-400 text-slate-950 rounded-2xl font-black text-2xl shadow-lg">
            ⭐
          </div>
          <div>
            <h3 className="text-lg font-black text-amber-300">
              {isEn ? 'Awesome Progress!' : 'அற்புதமான முன்னேற்றம்!'}
            </h3>
            <p className="text-xs font-bold text-slate-300">
              {isEn ? 'You earned +10 points on every correct answer!' : 'ஒவ்வொரு சரியான பதிலுக்கும் +10 புள்ளிகள்!'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black text-base rounded-2xl shadow-xl border-2 border-emerald-300 flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
        >
          <Sparkles className="w-5 h-5 text-slate-950" />
          <span>{isEn ? 'Continue Learning (+10 Points Ready!)' : 'தொடர்ந்து கற்போம் (+10 புள்ளிகள்!)'}</span>
        </button>
      </div>
    </div>
  );
};
