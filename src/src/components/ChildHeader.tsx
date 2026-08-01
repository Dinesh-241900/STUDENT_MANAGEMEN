import React from 'react';
import { ChildProfile } from '../types';
import { Award, BookOpen, Flame, UserCheck, LayoutDashboard, Grid, Globe, Sparkles, Trophy, Star } from 'lucide-react';
import { speakText } from '../utils/speechSynth';

export type AppViewMode = 'language' | 'sections' | 'learning' | 'gallery' | 'stickers' | 'dashboard' | 'sentences';

interface ChildHeaderProps {
  activeChild: ChildProfile;
  currentView: AppViewMode;
  languageTrack: 'tamil' | 'english';
  totalPoints?: number;
  onSelectView: (view: AppViewMode) => void;
  onSwitchChild: () => void;
  onOpenVideoModal?: () => void;
}

export const ChildHeader: React.FC<ChildHeaderProps> = ({
  activeChild,
  currentView,
  languageTrack = 'tamil',
  totalPoints = 0,
  onSelectView,
  onSwitchChild,
  onOpenVideoModal,
}) => {
  const handleViewChange = (view: AppViewMode) => {
    onSelectView(view);
    const lang = languageTrack === 'english' ? 'en' : 'ta';
    if (view === 'sections') {
      speakText(languageTrack === 'english' ? 'Select a topic section!' : 'தலைப்பைத் தேர்ந்தெடுங்கள்!', lang);
    } else if (view === 'learning') {
      speakText(languageTrack === 'english' ? 'Let us learn!' : 'பாடத்தைக் கற்போம்!', lang);
    } else if (view === 'gallery') {
      speakText(languageTrack === 'english' ? 'View your learned words!' : 'நீ கற்ற வார்த்தைகளைப் பார்!', lang);
    } else if (view === 'stickers') {
      speakText(languageTrack === 'english' ? 'Your sticker album!' : 'உன் வெற்றி ஆல்பம்!', lang);
    } else if (view === 'sentences') {
      speakText(languageTrack === 'english' ? 'Let us read sentences!' : 'வாக்கியங்களைப் படிப்போம்!', lang);
    } else if (view === 'dashboard') {
      speakText(languageTrack === 'english' ? 'Parent & Clinician Portal' : 'மருத்துவர் பெற்றோர் பக்கம்', lang);
    }
  };

  const isEn = languageTrack === 'english';
  const milestoneTarget = 40;
  const progressPercent = Math.min(100, Math.floor((totalPoints / milestoneTarget) * 100));

  return (
    <header className="w-full bg-slate-900 border-b-2 border-amber-400/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-white shadow-xl">
      {/* Child Avatar & Name + Points Milestone Badge */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-md border-2 border-white/20">
          {activeChild.avatar}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-extrabold text-lg text-amber-300">{activeChild.name}</h2>
            
            {/* Language Selection Badge Button */}
            <button
              type="button"
              onClick={() => handleViewChange('language')}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 font-extrabold text-xs rounded-lg border border-amber-400/60 shadow-md flex items-center gap-1 cursor-pointer transition-transform active:scale-95"
              title="Change Language Track"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{isEn ? '🔤 English' : '🌸 தமிழ்'}</span>
            </button>

            <button
              type="button"
              onClick={onSwitchChild}
              className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded-md border border-slate-600 transition-colors cursor-pointer flex items-center gap-1"
            >
              <UserCheck className="w-3 h-3" />
              <span>{isEn ? 'Switch Child' : 'மாற்று'}</span>
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300 mt-0.5">
            <span className="flex items-center gap-1 text-amber-400 font-bold bg-amber-400/10 px-1.5 py-0.5 rounded">
              <Flame className="w-3.5 h-3.5 fill-amber-400" />
              <span>{activeChild.streakDays} {isEn ? 'Days' : 'நாட்கள்'}</span>
            </span>
            <span>
              • {isEn ? (activeChild?.masteredWordIdsEnglish || activeChild?.masteredWordIds || []).length : (activeChild?.masteredWordIdsTamil || activeChild?.masteredWordIds || []).length}{' '}
              {isEn ? 'Words' : 'வார்த்தைகள்'}
            </span>
          </div>
        </div>

        {/* 40 Points Milestone Progress Button */}
        <button
          type="button"
          onClick={onOpenVideoModal}
          className="ml-2 px-3 py-1.5 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 hover:from-amber-500/30 border-2 border-amber-400/80 rounded-2xl flex items-center gap-2.5 shadow-lg transition-transform active:scale-95 cursor-pointer group"
        >
          <div className="p-1.5 bg-amber-400 text-slate-950 rounded-xl font-black text-sm shadow-md group-hover:scale-110 transition-transform flex items-center justify-center">
            <Trophy className="w-4 h-4 text-slate-950" />
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1">
              <span className="text-amber-300 font-black text-sm">
                {totalPoints} {isEn ? 'Points' : 'புள்ளிகள்'}
              </span>
              <span className="text-[10px] text-amber-200 font-extrabold bg-amber-400/20 px-1.5 py-0.2 rounded-full border border-amber-400/40">
                +10/ans
              </span>
            </div>
            {/* Progress bar to 40 pts */}
            <div className="w-24 bg-slate-950 h-2 rounded-full overflow-hidden border border-amber-400/60 mt-0.5">
              <div
                className="bg-gradient-to-r from-amber-400 to-orange-400 h-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          <div className="text-[11px] font-black text-amber-300 hidden sm:flex items-center gap-1">
            <span>🎬 40 pts</span>
          </div>
        </button>
      </div>

      {/* Navigation Buttons */}
      <nav className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleViewChange('sections')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
            currentView === 'sections'
              ? 'bg-amber-400 text-slate-950 shadow-lg scale-105 ring-2 ring-amber-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
          }`}
        >
          <Grid className="w-4 h-4 text-slate-950" />
          <span>{isEn ? 'Topics' : 'தலைப்புகள்'}</span>
        </button>

        <button
          type="button"
          onClick={() => handleViewChange('learning')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
            currentView === 'learning'
              ? 'bg-orange-400 text-slate-950 shadow-lg scale-105 ring-2 ring-orange-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>{isEn ? 'Learning' : 'கற்றல்'}</span>
        </button>

        <button
          type="button"
          onClick={() => handleViewChange('gallery')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
            currentView === 'gallery'
              ? 'bg-teal-400 text-slate-950 shadow-lg scale-105 ring-2 ring-teal-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>{isEn ? 'My Words' : 'என் வார்த்தைகள்'}</span>
        </button>

        <button
          type="button"
          onClick={() => handleViewChange('stickers')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
            currentView === 'stickers'
              ? 'bg-rose-400 text-slate-950 shadow-lg scale-105 ring-2 ring-rose-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700'
          }`}
        >
          <span>{isEn ? 'Stickers' : 'வெற்றி ஆல்பம்'}</span>
        </button>

        {/* Progression Sentences */}
        {(activeChild?.masteredWordIds || []).length >= 2 && (
          <button
            type="button"
            onClick={() => handleViewChange('sentences')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
              currentView === 'sentences'
                ? 'bg-indigo-400 text-slate-950 shadow-lg scale-105 ring-2 ring-indigo-300'
                : 'bg-indigo-950 text-indigo-200 hover:bg-indigo-900 border border-indigo-700/60'
            }`}
          >
            <span>{isEn ? 'Sentences' : 'வாக்கியங்கள்'}</span>
          </button>
        )}

        {/* Clinician / Parent Dashboard Button */}
        <button
          type="button"
          onClick={() => handleViewChange('dashboard')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all cursor-pointer ${
            currentView === 'dashboard'
              ? 'bg-cyan-500 text-slate-950 shadow-lg scale-105 ring-2 ring-cyan-300'
              : 'bg-cyan-950 text-cyan-200 hover:bg-cyan-900 border border-cyan-700/60'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 text-cyan-400" />
          <span>{isEn ? 'Clinician / Parent' : 'மருத்துவர் / பெற்றோர்'}</span>
        </button>
      </nav>
    </header>
  );
};
