import React, { useEffect } from 'react';
import { PointStyleConfig } from '../utils/pointsManager';
import { playSoundFx } from '../utils/speechSynth';
import { Sparkles, Plus } from 'lucide-react';

interface PointsPopupProps {
  pointStyle: PointStyleConfig;
  pointsAdded?: number;
  onAnimationEnd?: () => void;
}

export const PointsPopup: React.FC<PointsPopupProps> = ({
  pointStyle,
  pointsAdded = 10,
  onAnimationEnd,
}) => {
  useEffect(() => {
    playSoundFx('correct');
    const timer = setTimeout(() => {
      if (onAnimationEnd) onAnimationEnd();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onAnimationEnd]);

  return (
    <div className="fixed top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none flex flex-col items-center animate-bounce-short">
      <div className={`px-6 py-3.5 rounded-3xl ${pointStyle.badgeBg} border-4 ${pointStyle.borderColor} shadow-[0_0_40px_rgba(251,191,36,0.6)] flex items-center gap-3 text-white backdrop-blur-md transform hover:scale-110 transition-transform`}>
        <span className="text-3xl animate-spin">{pointStyle.icon}</span>
        <div className="flex flex-col">
          <div className="flex items-center gap-1 font-black text-3xl text-amber-300 drop-shadow-md">
            <Plus className="w-7 h-7 stroke-[3.5]" />
            <span>{pointsAdded}</span>
          </div>
          <span className="text-xs font-black uppercase tracking-wider text-white">
            {pointStyle.nameEnglish}
          </span>
        </div>
        <Sparkles className="w-8 h-8 text-amber-300 animate-pulse" />
      </div>

      {/* Twinkling particle burst */}
      <div className="flex items-center gap-2 mt-2 text-2xl animate-pulse">
        <span>✨</span>
        <span>{pointStyle.icon}</span>
        <span>🌟</span>
      </div>
    </div>
  );
};
