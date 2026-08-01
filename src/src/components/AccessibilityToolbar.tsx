import React from 'react';
import { Maximize2, Eye, Sparkles, Sun, Moon, Volume2 } from 'lucide-react';
import { speakTamil } from '../utils/speechSynth';

interface AccessibilityToolbarProps {
  bigVisualMode: boolean;
  onToggleBigVisual: () => void;
  captionsEnabled: boolean;
  onToggleCaptions: () => void;
  contrastTheme: 'aquatic' | 'desert' | 'dusk' | 'high-contrast';
  onChangeTheme: (theme: 'aquatic' | 'desert' | 'dusk' | 'high-contrast') => void;
  vibrationsEnabled: boolean;
  onToggleVibrations: () => void;
}

export const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({
  bigVisualMode,
  onToggleBigVisual,
  captionsEnabled,
  onToggleCaptions,
  contrastTheme,
  onChangeTheme,
  vibrationsEnabled,
  onToggleVibrations,
}) => {
  const isLight = contrastTheme === 'aquatic' || contrastTheme === 'desert';

  const toggleLightDark = () => {
    if (isLight) {
      onChangeTheme('dusk');
    } else {
      onChangeTheme('aquatic');
    }
  };

  return (
    <div className="w-full bg-slate-900/95 dark:bg-slate-900/95 border-b border-slate-700/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-slate-100 shadow-md">
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded border border-amber-400/30 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>அணுகல் வசதிகள் (Accessibility)</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Quick Light / Dark Mode Switch */}
        <button
          type="button"
          onClick={toggleLightDark}
          className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
            isLight
              ? 'bg-amber-300 text-slate-950 hover:bg-amber-400 ring-2 ring-amber-400'
              : 'bg-indigo-600 text-white hover:bg-indigo-500 ring-2 ring-indigo-400'
          }`}
          title="Toggle Light / Dark Mode"
        >
          {isLight ? <Sun className="w-4 h-4 text-amber-900" /> : <Moon className="w-4 h-4 text-indigo-100" />}
          <span>{isLight ? 'வெளிச்சம் (Light)' : 'இருள் (Dark)'}</span>
        </button>

        {/* Voice Test & Audio Unlock Button */}
        <button
          type="button"
          onClick={() => speakTamil('வணக்கம்! தமிழ் ஒலி சரியாக இயங்குகிறது!')}
          className="px-3 py-1.5 bg-rose-500 hover:bg-rose-400 text-white rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
          title="Click to test Tamil Voice Audio"
        >
          <Volume2 className="w-4 h-4 animate-bounce" />
          <span>குரல் சோதனை (Test Sound)</span>
        </button>

        {/* Big Visual Mode Toggle */}
        <button
          type="button"
          onClick={onToggleBigVisual}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            bigVisualMode
              ? 'bg-teal-500 text-slate-950 ring-2 ring-teal-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
          }`}
          title="Toggle Large Tap & Text Mode"
        >
          <Maximize2 className="w-4 h-4" />
          <span>பெரிய திரை (Big View)</span>
        </button>

        {/* Captions Toggle */}
        <button
          type="button"
          onClick={onToggleCaptions}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            captionsEnabled
              ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
          }`}
          title="Toggle On-screen Tamil Captions"
        >
          <Eye className="w-4 h-4" />
          <span>தலைப்புகள் (Captions)</span>
        </button>

        {/* Vibrations / Haptics Toggle */}
        <button
          type="button"
          onClick={onToggleVibrations}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            vibrationsEnabled
              ? 'bg-purple-500 text-white ring-2 ring-purple-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
          }`}
          title="Toggle Tactile Haptics"
        >
          <span>அதிர்வு (Haptics)</span>
        </button>

        {/* Contrast Themes Selector */}
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
          <span className="text-[10px] uppercase font-bold text-slate-400 px-1">நிறம்:</span>
          <button
            type="button"
            onClick={() => onChangeTheme('aquatic')}
            className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
              contrastTheme === 'aquatic'
                ? 'bg-cyan-400 text-slate-950 ring-2 ring-white font-extrabold'
                : 'text-slate-300 hover:text-white'
            }`}
            title="Aquatic Light Theme"
          >
            கடல் (Light)
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('desert')}
            className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
              contrastTheme === 'desert'
                ? 'bg-amber-300 text-amber-950 ring-2 ring-white font-extrabold'
                : 'text-slate-300 hover:text-white'
            }`}
            title="Desert Cream Light Theme"
          >
            பாலை
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('dusk')}
            className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
              contrastTheme === 'dusk'
                ? 'bg-slate-700 text-white ring-2 ring-white font-extrabold'
                : 'text-slate-300 hover:text-white'
            }`}
            title="Dusk Dark Theme"
          >
            இரவு (Dark)
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('high-contrast')}
            className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
              contrastTheme === 'high-contrast'
                ? 'bg-black text-yellow-300 border border-yellow-400 ring-2 ring-white font-extrabold'
                : 'text-slate-300 hover:text-white'
            }`}
            title="High Contrast Theme"
          >
            உயர் மாறுபாடு
          </button>
        </div>
      </div>
    </div>
  );
};
