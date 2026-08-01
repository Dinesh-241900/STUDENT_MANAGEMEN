import React, { useState, useEffect } from 'react';
import { ChildProfile, TamilWord } from './types';
import { TAMIL_WORDS_DATA, TOPIC_SECTIONS, TopicSection } from './data/wordsData';
import { ENGLISH_WORDS_DATA, ENGLISH_TOPIC_SECTIONS } from './data/englishWordsData';
import { AuthScreen } from './components/AuthScreen';
import { LanguageSelection } from './components/LanguageSelection';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { ChildHeader, AppViewMode } from './components/ChildHeader';
import { SectionSelection } from './components/SectionSelection';
import { SectionMiniGame } from './components/SectionMiniGame';
import { MasteryLoop } from './components/MasteryLoop';
import { LettersMasteryLoop } from './components/LettersMasteryLoop';
import { ALL_TAMIL_LETTERS } from './data/lettersData';
import { ALL_ENGLISH_LETTERS } from './data/englishLettersData';
import { LearnedWordsGallery } from './components/LearnedWordsGallery';
import { StickerAlbum } from './components/StickerAlbum';
import { ProgressionSentences } from './components/ProgressionSentences';
import { ClinicianDashboard } from './components/ClinicianDashboard';
import { FullscreenRewardVideo } from './components/FullscreenRewardVideo';
import { PointsPopup } from './components/PointsPopup';
import { getPointStyleForCategory, PointStyleConfig } from './utils/pointsManager';
import { speakText } from './utils/speechSynth';

const DEFAULT_DEMO_CHILDREN: ChildProfile[] = [
  {
    id: 'child_1',
    name: 'கவின் (Kavin)',
    age: 5,
    impairmentType: 'both',
    avatar: '👦',
    streakDays: 4,
    masteredWordIds: ['mango', 'apple', 'cow', 'dog', 'temple'],
    masteredWordIdsTamil: ['mango', 'apple', 'cow', 'dog', 'temple'],
    masteredWordIdsEnglish: ['apple', 'cat', 'dog'],
    currentLanguageTrack: 'tamil',
  },
  {
    id: 'child_2',
    name: 'இனியா (Iniya)',
    age: 6,
    impairmentType: 'hearing',
    avatar: '👧',
    streakDays: 7,
    masteredWordIds: ['mango', 'flower', 'mother'],
    masteredWordIdsTamil: ['mango', 'flower', 'mother'],
    masteredWordIdsEnglish: ['cat', 'bird'],
    currentLanguageTrack: 'tamil',
  },
  {
    id: 'child_3',
    name: 'முகிலன் (Mugilan)',
    age: 4,
    impairmentType: 'visual',
    avatar: '🧒',
    streakDays: 2,
    masteredWordIds: ['mango', 'peacock', 'temple'],
    masteredWordIdsTamil: ['mango', 'peacock', 'temple'],
    masteredWordIdsEnglish: ['dog', 'house'],
    currentLanguageTrack: 'tamil',
  },
];

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeChildId, setActiveChildId] = useState<string>('child_1');
  const [demoChildren, setDemoChildren] = useState<ChildProfile[]>(DEFAULT_DEMO_CHILDREN);

  // Parallel Language Track State ('tamil' | 'english')
  const [languageTrack, setLanguageTrack] = useState<'tamil' | 'english'>('tamil');

  // App View Mode (Default after login: Language Selection Screen)
  const [currentView, setCurrentView] = useState<AppViewMode>('language');

  // Selected Topic Section
  const [selectedCategory, setSelectedCategory] = useState<string | null>('பழங்கள்');
  const [activeMiniGameSection, setActiveMiniGameSection] = useState<TopicSection | null>(null);
  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState<string[]>(['fruits']);

  // Accessibility State
  const [bigVisualMode, setBigVisualMode] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [contrastTheme, setContrastTheme] = useState<'aquatic' | 'desert' | 'dusk' | 'high-contrast'>('aquatic');
  const [vibrationsEnabled, setVibrationsEnabled] = useState(true);

  // Points Reward System State
  const [totalPoints, setTotalPoints] = useState<number>(20); // Initial 20 pts for demo
  const [activePointsStyle, setActivePointsStyle] = useState<PointStyleConfig | null>(null);
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);

  // Add 10 points handler with category-specific point styling & milestone checks
  const handleAddPoints = (category?: string, customAmount: number = 10) => {
    const style = getPointStyleForCategory(category || selectedCategory || '');
    setActivePointsStyle(style);

    setTotalPoints((prevPoints) => {
      const nextPoints = prevPoints + customAmount;

      // Check if crossing a 40-point stage milestone (40, 80, 120, etc.)
      const prevMilestoneStage = Math.floor(prevPoints / 40);
      const nextMilestoneStage = Math.floor(nextPoints / 40);

      if (nextMilestoneStage > prevMilestoneStage || nextPoints >= 40) {
        setTimeout(() => {
          setShowVideoModal(true);
        }, 800);
      }

      return nextPoints;
    });
  };

  // Fetch children profiles from server on load
  useEffect(() => {
    fetch('/api/children')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDemoChildren(data);
        }
      })
      .catch((err) => console.warn('Could not fetch demo children:', err));
  }, []);

  const activeChild = demoChildren.find((c) => c.id === activeChildId) || demoChildren[0];

  // Active word dataset based on language track
  const allActiveWords = languageTrack === 'english' ? ENGLISH_WORDS_DATA : TAMIL_WORDS_DATA;

  // Check if current category is letters/alphabets
  const isLettersCategory =
    selectedCategory === 'எழுத்துக்கள்' ||
    selectedCategory === 'Letters' ||
    selectedCategory === 'English Letters (A-Z)' ||
    selectedCategory === 'Tamil Letters (உயிர் & மெய்)' ||
    (selectedCategory ? selectedCategory.toLowerCase().includes('letter') : false) ||
    (selectedCategory ? selectedCategory.toLowerCase().includes('எழுத்து') : false);

  // Words for currently selected section
  const currentSectionWords = allActiveWords.filter((w) => {
    if (!selectedCategory) return true;
    if (w.category === selectedCategory) return true;
    if (w.category.toLowerCase().includes(selectedCategory.toLowerCase())) return true;
    if (selectedCategory.toLowerCase().includes(w.category.toLowerCase())) return true;
    return false;
  });

  const targetWord = currentSectionWords[sectionWordIndex] || currentSectionWords[0] || allActiveWords[0];

  const handleLoginSuccess = (childId: string) => {
    setActiveChildId(childId);
    setIsAuthenticated(true);
    // Immediately show language selection screen after login
    setCurrentView('language');
  };

  const handleSelectLanguageTrack = (track: 'tamil' | 'english') => {
    setLanguageTrack(track);
    setSelectedCategory(track === 'english' ? 'English Letters (A-Z)' : 'எழுத்துக்கள்');
    
    // Update child profile's active track
    setDemoChildren((prev) =>
      prev.map((c) => (c.id === activeChild.id ? { ...c, currentLanguageTrack: track } : c))
    );

    if (track === 'english') {
      speakText("Welcome! Let's learn English together!", 'en');
    } else {
      speakText("வணக்கம்! தமிழ் கற்றலைத் தொடங்குவோம்!", 'ta');
    }

    setCurrentView('sections');
  };

  const handleSelectSection = (categoryTitle: string, level?: number) => {
    setSelectedCategory(categoryTitle);
    setCurrentLevel(level || 1);
    setSectionWordIndex(0);
    setCurrentView('learning');
  };

  const handleLaunchMiniGame = (section: TopicSection) => {
    setActiveMiniGameSection(section);
  };

  const handleCompleteMiniGame = (badgeId: string) => {
    if (!unlockedBadgeIds.includes(badgeId)) {
      setUnlockedBadgeIds((prev) => [...prev, badgeId]);
    }
    setActiveMiniGameSection(null);
  };

  const handleMasteredWord = async (wordId: string, rewardType: string, reaction: string) => {
    // Record session on backend
    try {
      await fetch('/api/session/record', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId: activeChild.id,
          wordId,
          accuracyPercent: 95,
          responseTimeMs: 2400,
          rewardCategory: rewardType,
          explicitReaction: reaction,
        }),
      });

      // Submit bandit feedback
      await fetch('/api/bandit/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId: activeChild.id,
          rewardCategory: rewardType,
          reaction,
        }),
      });
    } catch (err) {
      console.warn('Session record error:', err);
    }

    // Update child profile in local state per language track
    setDemoChildren((prev) =>
      prev.map((c) => {
        if (c.id === activeChild.id) {
          const currentMastered = c.masteredWordIds || [];
          const updatedWords = currentMastered.includes(wordId)
            ? currentMastered
            : [...currentMastered, wordId];

          if (languageTrack === 'english') {
            const curEng = c.masteredWordIdsEnglish || [];
            const updatedEng = curEng.includes(wordId) ? curEng : [...curEng, wordId];
            return { ...c, masteredWordIds: updatedWords, masteredWordIdsEnglish: updatedEng };
          } else {
            const curTam = c.masteredWordIdsTamil || [];
            const updatedTam = curTam.includes(wordId) ? curTam : [...curTam, wordId];
            return { ...c, masteredWordIds: updatedWords, masteredWordIdsTamil: updatedTam };
          }
        }
        return c;
      })
    );

    // Advance to next word in section sequence
    setSectionWordIndex((prev) => (prev + 1) % (currentSectionWords.length || 1));
  };

  // Mastered words list per language track
  const activeMasteredIds = languageTrack === 'english'
    ? (activeChild?.masteredWordIdsEnglish || activeChild?.masteredWordIds || [])
    : (activeChild?.masteredWordIdsTamil || activeChild?.masteredWordIds || []);

  const masteredWordsList = allActiveWords.filter((w) =>
    activeMasteredIds.includes(w.id)
  );

  // Toggle DOM dark class and data-theme for accessibility themes
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', contrastTheme);
    root.classList.remove('theme-aquatic', 'theme-desert', 'theme-dusk', 'theme-high-contrast', 'dark');
    root.classList.add(`theme-${contrastTheme}`);
    if (contrastTheme === 'dusk' || contrastTheme === 'high-contrast') {
      root.classList.add('dark');
    }
  }, [contrastTheme]);

  // Apply theme classes to outer wrapper
  const getThemeBgClass = () => {
    switch (contrastTheme) {
      case 'desert':
        return 'bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 text-amber-950 theme-desert';
      case 'dusk':
        return 'bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-slate-100 theme-dusk dark';
      case 'high-contrast':
        return 'bg-black text-yellow-300 theme-high-contrast dark';
      case 'aquatic':
      default:
        return 'bg-gradient-to-br from-sky-100 via-teal-50 to-cyan-100 text-slate-900 theme-aquatic';
    }
  };

  // 1. Auth Screen
  if (!isAuthenticated) {
    return (
      <AuthScreen
        onLoginSuccess={handleLoginSuccess}
        demoChildren={demoChildren}
      />
    );
  }

  // 2. Main App Screen
  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors ${getThemeBgClass()}`}>
      {/* Top Accessibility Bar */}
      <AccessibilityToolbar
        bigVisualMode={bigVisualMode}
        onToggleBigVisual={() => setBigVisualMode(!bigVisualMode)}
        captionsEnabled={captionsEnabled}
        onToggleCaptions={() => setCaptionsEnabled(!captionsEnabled)}
        contrastTheme={contrastTheme}
        onChangeTheme={(th) => setContrastTheme(th)}
        vibrationsEnabled={vibrationsEnabled}
        onToggleVibrations={() => setVibrationsEnabled(!vibrationsEnabled)}
      />

      {/* Child Header Navigation */}
      <ChildHeader
        activeChild={activeChild}
        currentView={currentView}
        languageTrack={languageTrack}
        onSelectView={(view) => setCurrentView(view)}
        onSwitchChild={() => setIsAuthenticated(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 py-6 px-2 sm:px-4">
        {currentView === 'language' && (
          <LanguageSelection
            selectedLanguage={languageTrack}
            onSelectLanguage={handleSelectLanguageTrack}
          />
        )}

        {currentView === 'sections' && (
          <SectionSelection
            allWords={allActiveWords}
            activeChild={activeChild}
            selectedCategory={selectedCategory}
            languageTrack={languageTrack}
            onSelectSection={handleSelectSection}
            onLaunchMiniGame={handleLaunchMiniGame}
            unlockedBadgeIds={unlockedBadgeIds}
          />
        )}

        {currentView === 'learning' &&
          (isLettersCategory ? (
            <LettersMasteryLoop
              activeChild={activeChild}
              languageTrack={languageTrack}
              bigVisualMode={bigVisualMode}
              captionsEnabled={captionsEnabled}
              currentLevel={currentLevel}
              onMasteredLetter={(letterId) => {
                setDemoChildren((prev) =>
                  prev.map((c) => {
                    if (c.id === activeChild.id) {
                      const cur = c.masteredWordIds || [];
                      const updated = cur.includes(letterId) ? cur : [...cur, letterId];
                      if (languageTrack === 'english') {
                        const curEng = c.masteredWordIdsEnglish || [];
                        const updatedEng = curEng.includes(letterId) ? curEng : [...curEng, letterId];
                        return { ...c, masteredWordIds: updated, masteredWordIdsEnglish: updatedEng };
                      } else {
                        const curTam = c.masteredWordIdsTamil || [];
                        const updatedTam = curTam.includes(letterId) ? curTam : [...curTam, letterId];
                        return { ...c, masteredWordIds: updated, masteredWordIdsTamil: updatedTam };
                      }
                    }
                    return c;
                  })
                );
              }}
              onLaunchLetterMiniGame={() => {
                const sectionList = languageTrack === 'english' ? ENGLISH_TOPIC_SECTIONS : TOPIC_SECTIONS;
                const letterSec = sectionList.find((s) => s.id === 'letters') || sectionList[0];
                setActiveMiniGameSection(letterSec);
              }}
              onBackToSections={() => setCurrentView('sections')}
            />
          ) : (
            <MasteryLoop
              targetWord={targetWord}
              activeChild={activeChild}
              languageTrack={languageTrack}
              currentLevel={currentLevel}
              onMasteredWord={handleMasteredWord}
              bigVisualMode={bigVisualMode}
              captionsEnabled={captionsEnabled}
            />
          ))}

        {currentView === 'gallery' && (
          <LearnedWordsGallery masteredWords={masteredWordsList} languageTrack={languageTrack} />
        )}

        {currentView === 'stickers' && (
          <StickerAlbum
            unlockedStickerIds={activeMasteredIds.map((wId) => wId.replace('word_', ''))}
            unlockedBadgeIds={unlockedBadgeIds}
            languageTrack={languageTrack}
          />
        )}

        {currentView === 'sentences' && <ProgressionSentences languageTrack={languageTrack} />}

        {currentView === 'dashboard' && <ClinicianDashboard />}
      </main>

      {/* Section Bonus Mini-Game Reward Modal */}
      {activeMiniGameSection && (
        <SectionMiniGame
          section={activeMiniGameSection}
          sectionWords={
            activeMiniGameSection.id === 'letters'
              ? (languageTrack === 'english' ? ALL_ENGLISH_LETTERS : ALL_TAMIL_LETTERS).map((l: any) => ({
                  id: l.id,
                  wordTamil: l.letterDisplay || l.letterTamil,
                  wordTransliteration: l.letterTransliteration || l.letterDisplay,
                  meaningTamil: l.anchorWordTamil || l.anchorWordEnglish,
                  meaningEnglish: l.anchorWordEnglish,
                  category: languageTrack === 'english' ? 'Letters' : 'எழுத்துக்கள்',
                  svgSymbol: l.anchorSymbol,
                  difficulty: 1,
                  syllables: [l.letterDisplay || l.letterTamil],
                  distractorWords: [],
                  audioKey: l.id,
                  tasks: [],
                }))
              : allActiveWords.filter((w) =>
                  w.category === activeMiniGameSection.titleTamil ||
                  w.category === activeMiniGameSection.titleEnglish
                )
          }
          onCompleteGame={handleCompleteMiniGame}
          onClose={() => setActiveMiniGameSection(null)}
        />
      )}
    </div>
  );
}
