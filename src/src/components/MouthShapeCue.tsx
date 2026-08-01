import React from 'react';
import { Eye, VolumeX, Sparkles } from 'lucide-react';

interface MouthShapeCueProps {
  mouthShape: 'wide_open' | 'smiling' | 'rounded' | 'tongue_teeth' | 'lips_closed' | 'throat_jaw';
  descTamil: string;
  descEnglish: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const MouthShapeCue: React.FC<MouthShapeCueProps> = ({
  mouthShape,
  descTamil,
  descEnglish,
  className = '',
  size = 'md',
}) => {
  const getDimensions = () => {
    switch (size) {
      case 'sm':
        return { width: 50, height: 50, text: 'text-xs' };
      case 'lg':
        return { width: 90, height: 90, text: 'text-sm' };
      case 'md':
      default:
        return { width: 70, height: 70, text: 'text-xs' };
    }
  };

  const dim = getDimensions();

  const renderMouthSvg = () => {
    switch (mouthShape) {
      case 'wide_open':
        return (
          <svg width={dim.width} height={dim.height} viewBox="0 0 100 100">
            {/* Face/lips outline */}
            <path d="M 15 50 Q 50 15 85 50 Q 50 90 15 50 Z" fill="#1e293b" stroke="#f59e0b" strokeWidth="6" />
            {/* Upper Teeth */}
            <rect x="30" y="28" width="40" height="10" rx="3" fill="#ffffff" />
            {/* Tongue */}
            <path d="M 32 68 Q 50 50 68 68 Q 50 82 32 68 Z" fill="#f43f5e" />
          </svg>
        );

      case 'smiling':
        return (
          <svg width={dim.width} height={dim.height} viewBox="0 0 100 100">
            {/* Wide smiling lips */}
            <path d="M 10 40 Q 50 85 90 40 Q 50 25 10 40 Z" fill="#fda4af" stroke="#f43f5e" strokeWidth="6" />
            {/* White teeth line */}
            <path d="M 18 42 Q 50 65 82 42" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
          </svg>
        );

      case 'rounded':
        return (
          <svg width={dim.width} height={dim.height} viewBox="0 0 100 100">
            {/* Outer rounded lips */}
            <circle cx="50" cy="50" r="38" fill="#f43f5e" stroke="#fbbf24" strokeWidth="6" />
            {/* Inner O mouth opening */}
            <circle cx="50" cy="50" r="20" fill="#0f172a" />
            <circle cx="50" cy="50" r="14" fill="#1e293b" />
          </svg>
        );

      case 'tongue_teeth':
        return (
          <svg width={dim.width} height={dim.height} viewBox="0 0 100 100">
            <path d="M 15 45 Q 50 20 85 45 Q 50 85 15 45 Z" fill="#1e293b" stroke="#f59e0b" strokeWidth="5" />
            {/* Upper Teeth */}
            <rect x="32" y="26" width="36" height="12" rx="2" fill="#ffffff" />
            {/* Tongue Tip touching upper teeth */}
            <path d="M 38 48 C 38 32 62 32 62 48 C 62 60 38 60 38 48 Z" fill="#f43f5e" stroke="#e11d48" strokeWidth="3" />
          </svg>
        );

      case 'lips_closed':
        return (
          <svg width={dim.width} height={dim.height} viewBox="0 0 100 100">
            {/* Lips pressed together */}
            <path d="M 15 50 Q 50 35 85 50 Q 50 65 15 50 Z" fill="#f43f5e" stroke="#881337" strokeWidth="5" />
            <line x1="18" y1="50" x2="82" y2="50" stroke="#881337" strokeWidth="4" />
          </svg>
        );

      case 'throat_jaw':
      default:
        return (
          <svg width={dim.width} height={dim.height} viewBox="0 0 100 100">
            {/* Profile jaw opening with air stream lines */}
            <path d="M 25 20 Q 75 25 80 50 Q 70 85 25 80" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
            <path d="M 35 38 Q 65 50 35 68 Z" fill="#f43f5e" />
            {/* Airflow waves from throat */}
            <path d="M 12 40 Q 20 35 28 40" stroke="#38bdf8" strokeWidth="4" fill="none" />
            <path d="M 12 50 Q 20 45 28 50" stroke="#38bdf8" strokeWidth="4" fill="none" />
            <path d="M 12 60 Q 20 55 28 60" stroke="#38bdf8" strokeWidth="4" fill="none" />
          </svg>
        );
    }
  };

  return (
    <div className={`flex items-center gap-3 bg-slate-950 p-2.5 sm:p-3 rounded-2xl border-2 border-amber-400/80 shadow-md ${className}`}>
      <div className="bg-slate-900 p-1.5 rounded-xl border border-amber-400/50 shrink-0">
        {renderMouthSvg()}
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 text-amber-300 font-extrabold text-xs uppercase tracking-wide">
          <Eye className="w-3.5 h-3.5 text-cyan-400" />
          <VolumeX className="w-3.5 h-3.5 text-amber-400" />
          <span>ஒலி வடிவம் (Visual Mouth Cue)</span>
        </div>
        <div className="text-sm font-black text-slate-100 mt-0.5 leading-snug">
          {descTamil}
        </div>
        <div className="text-[11px] font-bold text-slate-400">
          {descEnglish}
        </div>
      </div>
    </div>
  );
};
