import React from 'react';
import { TOPIC_SECTIONS, TopicSection } from '../data/wordsData';
import { ENGLISH_TOPIC_SECTIONS } from '../data/englishWordsData';
import { TamilWord, ChildProfile } from '../types';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { Sparkles, Trophy, Star, CheckCircle2, Play, Volume2 } from 'lucide-react';
import { speakText } from '../utils/speechSynth';
import { QuickLevelGame, QuickGameType } from './QuickLevelGame';

interface SectionSelectionProps {
  allWords: TamilWord[];
  activeChild: ChildProfile;
  selectedCategory: string | null;
  languageTrack?: 'tamil' | 'english';
  onSelectSection: (categoryTitle: string, level?: number) => void;
  onLaunchMiniGame: (section: TopicSection) => void;
  unlockedBadgeIds?: string[];
}

export const SectionSelection: React.FC<SectionSelectionProps> = ({
  allWords,
  activeChild,
  selectedCategory,
  languageTrack = 'tamil',
  onSelectSection,
  onLaunchMiniGame,
  unlockedBadgeIds = [],
}) => {
  const isEn = languageTrack === 'english';
  const sectionsList = isEn ? ENGLISH_TOPIC_SECTIONS : TOPIC_SECTIONS;
  const masteredIds = isEn
    ? (activeChild?.masteredWordIdsEnglish || activeChild?.masteredWordIds || [])
    : (activeChild?.masteredWordIdsTamil || activeChild?.masteredWordIds || []);

  // Per section level selection state
  const [sectionSelectedLevels, setSectionSelectedLevels] = React.useState<{ [secId: string]: number }>({});
  const [activeQuickGame, setActiveQuickGame] = React.useState<QuickGameType | null>(null);

  const handleSpeakSection = (text: string) => {
    speakText(text, isEn ? 'en' : 'ta');
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-8 p-3 sm:p-6">
      {/* Home Banner */}
      <div className="w-full bg-slate-900 border-4 border-amber-400 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-400 text-slate-950 rounded-2xl border-2 border-amber-600 shadow-lg animate-bounce">
            <Sparkles className="w-10 h-10 text-slate-950" />
          </div>
          <div>
            <div className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
              {isEn ? 'English Learning Track' : 'தமிழ் கற்றல் பிரிவு (Tamil Track)'}
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-amber-300 tracking-wide mt-1">
              {isEn ? 'Choose a Topic Section' : 'பிரிவைத் தேர்ந்தெடுங்கள்'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 font-extrabold mt-0.5">
              {isEn
                ? 'Select a section to begin learning or play bonus mini-games!'
                : 'Select a section to begin learning or play bonus mini-games!'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleSpeakSection(isEn ? 'Choose a topic section!' : 'கற்றல் தலைப்பைத் தேர்ந்தெடுங்கள்')}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-lg flex items-center gap-2 cursor-pointer transition-transform active:scale-95 border-2 border-amber-600 shrink-0"
        >
          <Volume2 className="w-5 h-5 text-slate-950" />
          <span>{isEn ? 'Speak Title' : 'தலைப்பை உச்சரி'}</span>
        </button>
      </div>

      {/* Grid of Section Cards */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {sectionsList.map((section) => {
          const matchingCategoryName = isEn ? section.titleEnglish : section.titleTamil;

          // Words belonging to this category section
          const sectionWords = allWords.filter(
            (w) =>
              w.category === matchingCategoryName ||
              w.category.toLowerCase().includes(matchingCategoryName.toLowerCase()) ||
              w.category === section.titleTamil
          );
          const totalWords = sectionWords.length || 1;

          // Mastered words count
          const masteredCount = sectionWords.filter((w) => masteredIds.includes(w.id)).length;
          const isFullyMastered = masteredCount >= totalWords && totalWords > 0;
          const progressPercent = Math.min(100, Math.round((masteredCount / totalWords) * 100));

          const isSelected = selectedCategory === matchingCategoryName || selectedCategory === section.titleTamil;
          const hasBadge = unlockedBadgeIds.includes(section.id);

          return (
            <div
              key={section.id}
              className={`relative rounded-3xl p-6 transition-all duration-300 shadow-xl border-4 flex flex-col justify-between gap-5 bg-slate-900 ${
                isSelected
                  ? 'border-amber-400 ring-8 ring-amber-400/40 scale-[1.02] z-10'
                  : 'border-slate-800 hover:border-amber-400/80 hover:scale-[1.01]'
              }`}
            >
              {/* Top Card Bar */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  {/* Large Vivid Illustration Icon */}
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${section.colorClass} shadow-lg border-2`}>
                    <WordSymbolSvg symbol={section.iconSymbol} size={64} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-amber-300 flex items-center gap-2">
                      <span>{isEn ? section.titleEnglish : section.titleTamil}</span>
                      {isFullyMastered && (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400 animate-bounce" />
                      )}
                    </h2>
                    {!isEn && (
                      <div className="text-xs font-bold text-slate-300 mt-0.5">
                        {section.titleEnglish}
                      </div>
                    )}
                  </div>
                </div>

                {/* Badge Status */}
                {hasBadge && (
                  <div className="flex items-center gap-1 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black border border-amber-600 shadow-md">
                    <Trophy className="w-4 h-4 text-slate-950" />
                    <span>{isEn ? 'Badge Earned' : 'பேட்ஜ் உண்டு'}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 font-extrabold line-clamp-2">
                {isEn ? (section.descriptionEnglish || section.descriptionTamil) : section.descriptionTamil}
              </p>

              {/* Progress Bar & Stars */}
              <div className="bg-slate-950 p-4 rounded-2xl border-2 border-slate-800 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-amber-300">
                    {masteredCount} / {totalWords}{' '}
                    {isEn ? 'Mastered' : 'கற்றுவிட்டீர்கள்'}
                  </span>
                  <span className="text-emerald-400 font-mono">{progressPercent}%</span>
                </div>

                {/* Visual Progress Bar */}
                <div className="w-full bg-slate-800 h-3.5 rounded-full overflow-hidden border border-slate-700">
                  <div
                    className="bg-gradient-to-r from-emerald-400 to-amber-400 h-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Stars Display */}
                <div className="flex items-center gap-1.5 mt-1 overflow-x-auto pb-1">
                  {sectionWords.map((word, i) => {
                    const isWordMastered = masteredIds.includes(word.id);
                    return (
                      <div
                        key={i}
                        className={`p-1.5 rounded-xl border flex items-center gap-1 text-xs font-bold shrink-0 ${
                          isWordMastered
                            ? 'bg-amber-400 text-slate-950 border-amber-500'
                            : 'bg-slate-900 text-slate-500 border-slate-800'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${isWordMastered ? 'fill-slate-950' : ''}`} />
                        <span>{isEn ? word.wordTransliteration : word.wordTamil}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

                {/* Level Path / Ladder Display */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                  <div className="text-xs font-black text-amber-300 uppercase">
                    {isEn ? 'Difficulty Level:' : 'கடின நிலை:'}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4].map((lvl) => {
                      const isLvl2Unlocked = masteredCount >= 1;
                      const isLvl3Unlocked = masteredCount >= 2;
                      const isLvl4Unlocked = masteredCount >= 3 || isFullyMastered;
                      const isUnlocked =
                        lvl === 1 ||
                        (lvl === 2 && isLvl2Unlocked) ||
                        (lvl === 3 && isLvl3Unlocked) ||
                        (lvl === 4 && isLvl4Unlocked);
                      const currentSecLevel = sectionSelectedLevels[section.id] || 1;
                      const isSelected = currentSecLevel === lvl;

                      return (
                        <button
                          key={lvl}
                          type="button"
                          disabled={!isUnlocked}
                          onClick={() => setSectionSelectedLevels((prev) => ({ ...prev, [section.id]: lvl }))}
                          className={`px-2.5 py-1 rounded-xl text-xs font-black flex items-center gap-1 transition-transform cursor-pointer ${
                            isSelected
                              ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300 scale-105'
                              : isUnlocked
                              ? 'bg-slate-800 text-amber-300 hover:bg-slate-700 border border-slate-700'
                              : 'bg-slate-900 text-slate-600 border border-slate-800 opacity-60 cursor-not-allowed'
                          }`}
                        >
                          <Star className={`w-3.5 h-3.5 ${isSelected ? 'fill-slate-950' : isUnlocked ? 'fill-amber-400 text-amber-400' : ''}`} />
                          <span>{isEn ? `Lvl ${lvl}` : `நிலை ${lvl}`}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              {/* Actions: Start Learning / Play Mini-Game */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    const chosenLevel = sectionSelectedLevels[section.id] || 1;
                    onSelectSection(matchingCategoryName, chosenLevel);
                    handleSpeakSection(
                      isEn
                        ? `Selected ${section.titleEnglish} Level ${chosenLevel}`
                        : `${section.titleTamil} நிலை ${chosenLevel} தேர்வு செய்யப்பட்டது`
                    );
                  }}
                  className="flex-1 px-5 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base rounded-2xl shadow-lg transition-transform active:scale-95 border-2 border-amber-600 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-slate-950" />
                  <span>{isEn ? 'Start Learning' : 'கற்க தொடங்கு'}</span>
                </button>

                {/* Level Reward Game Button */}
                <button
                  type="button"
                  onClick={() => {
                    const sampleWord = sectionWords[0];
                    if (sampleWord) {
                      setActiveQuickGame('one_tap_match');
                    } else {
                      onLaunchMiniGame(section);
                    }
                  }}
                  className={`px-4 py-3 rounded-2xl font-black text-sm border-2 transition-transform active:scale-95 flex items-center gap-2 cursor-pointer shadow-lg ${
                    isFullyMastered
                      ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 border-emerald-300 ring-4 ring-emerald-400/40 animate-pulse'
                      : 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-600'
                  }`}
                >
                  <Trophy className="w-5 h-5 text-slate-950" />
                  <span>
                    {isEn ? 'Level Reward Game' : 'நிலை விளையாட்டு'}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Level-Complete Games Playground Section */}
      <div className="w-full bg-slate-900 border-4 border-amber-400 rounded-3xl p-6 shadow-2xl flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-400 text-slate-950 rounded-2xl border-2 border-amber-600 shadow-md">
            <Sparkles className="w-6 h-6 text-slate-950 animate-spin" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-300">
              {isEn ? '6 Quick Level-Complete Reward Games' : '6 நிலை நிறைவு விரைவு விளையாட்டுகள்'}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-200">
              {isEn
                ? 'Single-action games triggered automatically on completing any level!'
                : 'ஒவ்வொரு நிலை முடிவிலும் தோன்றும் 1-தொடு விரைவு விளையாட்டுகள்!'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 w-full">
          {[
            { type: 'one_tap_match' as QuickGameType, labelEn: '1. One Tap Match', labelTa: '1. ஒரு தொடு பொருத்தம்', icon: '🎯' },
            { type: 'spot_odd' as QuickGameType, labelEn: '2. Spot the Odd', labelTa: '2. வேற்றதை கண்டுபிடி', icon: '🔍' },
            { type: 'basket_drag' as QuickGameType, labelEn: '3. Drag Basket', labelTa: '3. கூடைக்குள் தள்ளு', icon: '🧺' },
            { type: 'swipe_wrong' as QuickGameType, labelEn: '4. Swipe Away', labelTa: '4. வெளியே தள்ளு', icon: '↗️' },
            { type: 'connect_match' as QuickGameType, labelEn: '5. Connect Lines', labelTa: '5. கோடு வரைந்து இணை', icon: '🔗' },
            { type: 'tap_color' as QuickGameType, labelEn: '6. Match Color', labelTa: '6. வண்ணத்தைத் தொடு', icon: '🎨' },
          ].map((g) => (
            <button
              key={g.type}
              type="button"
              onClick={() => setActiveQuickGame(g.type)}
              className="p-3 bg-slate-800 hover:bg-slate-700 border-2 border-amber-400/80 rounded-2xl flex flex-col items-center gap-1 text-center shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <span className="text-2xl">{g.icon}</span>
              <span className="text-xs font-black text-amber-300">
                {isEn ? g.labelEn : g.labelTa}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Quick Game Modal */}
      {activeQuickGame && (
        <QuickLevelGame
          languageTrack={languageTrack}
          forcedGameType={activeQuickGame}
          onComplete={() => setActiveQuickGame(null)}
          onClose={() => setActiveQuickGame(null)}
        />
      )}
    </div>
  );
};
