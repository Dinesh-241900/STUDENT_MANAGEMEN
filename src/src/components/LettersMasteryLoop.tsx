import React, { useState, useEffect } from 'react';
import { TAMIL_LETTER_GROUPS, ALL_TAMIL_LETTERS } from '../data/lettersData';
import { ENGLISH_LETTER_GROUPS, ALL_ENGLISH_LETTERS } from '../data/englishLettersData';
import { ChildProfile } from '../types';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { MouthShapeCue } from './MouthShapeCue';
import { KuttyMascot } from './KuttyMascot';
import { SayItTask } from './tasks/SayItTask';
import { ConfettiCelebration } from './ConfettiCelebration';
import { QuickLevelGame } from './QuickLevelGame';
import {
  Sparkles,
  Volume2,
  CheckCircle,
  Trophy,
  ArrowLeft,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import {
  speakText,
  playSoundFx,
  triggerVibration,
  getRandomPhrase,
  KUTTY_PRAISE_PHRASES,
  KUTTY_ENCOURAGE_PHRASES,
  KUTTY_INTERACTION_PHRASES,
} from '../utils/speechSynth';

interface LettersMasteryLoopProps {
  activeChild: ChildProfile;
  languageTrack?: 'tamil' | 'english';
  bigVisualMode?: boolean;
  captionsEnabled?: boolean;
  currentLevel?: number;
  onMasteredLetter: (letterId: string) => void;
  onLaunchLetterMiniGame: (group: any) => void;
  onBackToSections: () => void;
}

export const LettersMasteryLoop: React.FC<LettersMasteryLoopProps> = ({
  activeChild,
  languageTrack = 'tamil',
  bigVisualMode = false,
  captionsEnabled = true,
  currentLevel = 1,
  onMasteredLetter,
  onLaunchLetterMiniGame,
  onBackToSections,
}) => {
  const isEn = languageTrack === 'english';
  const letterGroups = isEn ? ENGLISH_LETTER_GROUPS : TAMIL_LETTER_GROUPS;
  const allLettersList = isEn ? ALL_ENGLISH_LETTERS : ALL_TAMIL_LETTERS;

  const [selectedGroupIndex, setSelectedGroupIndex] = useState(0);
  const [currentLetterGroup, setCurrentLetterGroup] = useState<any>(letterGroups[0]);

  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [currentTaskType, setCurrentTaskType] = useState<
    'hear_find' | 'picture_match' | 'say_it'
  >('hear_find');

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isTaskCorrect, setIsTaskCorrect] = useState<boolean | null>(null);

  const [kuttyPose, setKuttyPose] = useState<'idle' | 'happy' | 'soar' | 'tilt' | 'dance'>('idle');
  const [kuttySpeech, setKuttySpeech] = useState<string>(
    isEn
      ? "Welcome! Let's learn letters with fun sounds!"
      : 'வணக்கம்! எழுத்துக்களை ஓசையோடு கற்று மகிழ்வோம்!'
  );

  const [showConfetti, setShowConfetti] = useState(false);
  const [showQuickGame, setShowQuickGame] = useState(false);
  const [showGroupCompletionModal, setShowGroupCompletionModal] = useState(false);

  const masteredIds = isEn
    ? (activeChild?.masteredWordIdsEnglish || activeChild?.masteredWordIds || [])
    : (activeChild?.masteredWordIdsTamil || activeChild?.masteredWordIds || []);

  // Sync group selection
  useEffect(() => {
    const group = letterGroups[selectedGroupIndex] || letterGroups[0];
    setCurrentLetterGroup(group);
    setCurrentLetterIndex(0);
    setCurrentTaskType('hear_find');
    setSelectedOptionId(null);
    setIsTaskCorrect(null);
  }, [selectedGroupIndex, languageTrack]);

  const currentLetter: any =
    currentLetterGroup.letters[currentLetterIndex] || currentLetterGroup.letters[0];

  const letterDisplayStr = isEn ? currentLetter.letterDisplay : currentLetter.letterTamil;
  const anchorWordStr = isEn ? currentLetter.anchorWordEnglish : currentLetter.anchorWordTamil;

  // Helper TTS speaker
  const speakCurrentLetter = () => {
    if (isEn) {
      speakText(`Letter ${letterDisplayStr}... as in ${anchorWordStr}`, 'en');
    } else {
      speakText(`${currentLetter.letterTamil}... ${currentLetter.anchorWordTamil}`, 'ta');
    }
  };

  // Auto-pronounce on new letter display
  useEffect(() => {
    setKuttyPose('happy');
    setKuttySpeech(
      isEn
        ? `This is letter "${letterDisplayStr}" for ${anchorWordStr}!`
        : `இது "${currentLetter.letterTamil}" எழுத்து. ${currentLetter.anchorWordTamil}!`
    );
    speakCurrentLetter();
  }, [currentLetter.id]);

  // Handle task type switching for current letter
  const nextTaskTypes: ('hear_find' | 'picture_match' | 'say_it')[] = [
    'hear_find',
    'picture_match',
    'say_it',
  ];

  const handleAdvanceTask = () => {
    setSelectedOptionId(null);
    setIsTaskCorrect(null);

    const currentIdx = nextTaskTypes.indexOf(currentTaskType);
    if (currentIdx < nextTaskTypes.length - 1) {
      setCurrentTaskType(nextTaskTypes[currentIdx + 1]);
    } else {
      // Letter fully completed!
      onMasteredLetter(currentLetter.id);
      setShowConfetti(true);
      setShowQuickGame(true);
      playSoundFx('correct');

      const praise = isEn ? 'Great job!' : getRandomPhrase(KUTTY_PRAISE_PHRASES);
      setKuttyPose('dance');
      setKuttySpeech(
        isEn
          ? `Awesome! You mastered letter "${letterDisplayStr}"! ${praise}`
          : `அற்புதம்! "${currentLetter.letterTamil}" எழுத்து தேர்ச்சி பெற்றது! ${praise}`
      );
      speakText(
        isEn
          ? `Awesome! You mastered letter ${letterDisplayStr}!`
          : `அற்புதம்! ${currentLetter.letterTamil} எழுத்து தேர்ச்சி கிடைத்தது!`,
        isEn ? 'en' : 'ta'
      );

      setTimeout(() => setShowConfetti(false), 2500);

      if (currentLetterIndex < currentLetterGroup.letters.length - 1) {
        setTimeout(() => {
          setCurrentLetterIndex((prev) => prev + 1);
          setCurrentTaskType('hear_find');
        }, 1600);
      } else {
        // Full group mastered!
        setTimeout(() => {
          setShowGroupCompletionModal(true);
        }, 1600);
      }
    }
  };

  // Option selection for "Hear & Find" task
  const handleHearFindSelect = (letterObj: any) => {
    setSelectedOptionId(letterObj.id);
    triggerVibration(50);

    const isMatch = letterObj.id === currentLetter.id;
    if (isMatch) {
      setIsTaskCorrect(true);
      playSoundFx('correct');
      triggerVibration([80, 50, 80]);

      const praise = isEn ? 'Correct!' : getRandomPhrase(KUTTY_PRAISE_PHRASES);
      setKuttyPose('happy');
      const optStr = isEn ? letterObj.letterDisplay : letterObj.letterTamil;
      setKuttySpeech(isEn ? `Correct! Letter "${optStr}"! ${praise}` : `சரியான விடை! "${optStr}"! ${praise}`);
      speakText(isEn ? `Correct! Letter ${optStr}!` : `சரியான விடை! ${optStr}!`, isEn ? 'en' : 'ta');

      setTimeout(() => handleAdvanceTask(), 1500);
    } else {
      setIsTaskCorrect(false);
      playSoundFx('wrong');
      const encourage = isEn ? 'Try again!' : getRandomPhrase(KUTTY_ENCOURAGE_PHRASES);
      setKuttyPose('tilt');
      setKuttySpeech(encourage);
      speakText(encourage, isEn ? 'en' : 'ta');
    }
  };

  // Option selection for "Which Picture Matches?" task
  const handlePictureMatchSelect = (opt: { id: string; label: string; isCorrect: boolean }) => {
    setSelectedOptionId(opt.id);
    triggerVibration(50);

    if (opt.isCorrect) {
      setIsTaskCorrect(true);
      playSoundFx('correct');
      triggerVibration([80, 50, 80]);

      const praise = isEn ? 'Well done!' : getRandomPhrase(KUTTY_PRAISE_PHRASES);
      setKuttyPose('soar');
      setKuttySpeech(
        isEn
          ? `Correct picture! Letter "${letterDisplayStr}" for "${opt.label}"!`
          : `சரியான படம்! "${currentLetter.letterTamil}" க்கு "${opt.label}"! ${praise}`
      );
      speakText(
        isEn ? `Correct picture for letter ${letterDisplayStr}!` : `சரியான படம்! ${currentLetter.letterTamil} க்கு ${opt.label}!`,
        isEn ? 'en' : 'ta'
      );

      setTimeout(() => handleAdvanceTask(), 1500);
    } else {
      setIsTaskCorrect(false);
      playSoundFx('wrong');
      const encourage = isEn ? 'Give it another try!' : getRandomPhrase(KUTTY_ENCOURAGE_PHRASES);
      setKuttyPose('tilt');
      setKuttySpeech(encourage);
      speakText(encourage, isEn ? 'en' : 'ta');
    }
  };

  // Generate options for Hear & Find dynamically scaled by currentLevel (1 to 4)
  const getHearFindOptions = (): any[] => {
    const distractors = allLettersList.filter((l: any) => l.id !== currentLetter.id);
    const shuffled = [...distractors].sort((a: any, b: any) => a.id.localeCompare(b.id));
    
    // Level 1: 1 distractor (2 options total)
    // Level 2: 2 distractors (3 options total)
    // Level 3 & 4: 3 distractors (4 options total)
    const distractorCount = currentLevel === 1 ? 1 : currentLevel === 2 ? 2 : 3;
    const chosenDistractors = shuffled.slice(0, distractorCount);
    const combined = [currentLetter, ...chosenDistractors];
    return combined.sort((a: any, b: any) => a.id.localeCompare(b.id));
  };

  // Generate options for Picture Match dynamically scaled by currentLevel
  const getPictureMatchOptions = () => {
    const correctOpt = {
      id: currentLetter.anchorSymbol,
      label: isEn ? currentLetter.anchorWordEnglish : currentLetter.anchorWordTamil,
      symbol: currentLetter.anchorSymbol,
      isCorrect: true,
    };

    const wrongLetters = allLettersList.filter(
      (l: any) => l.id !== currentLetter.id && l.anchorSymbol !== currentLetter.anchorSymbol
    );
    const sorted = [...wrongLetters].sort((a: any, b: any) => a.id.localeCompare(b.id));

    const distractorCount = currentLevel === 1 ? 1 : currentLevel === 2 ? 2 : 3;
    const wrongOpts = sorted.slice(0, distractorCount).map((l: any) => ({
      id: `${l.anchorSymbol}_${l.id}`,
      label: isEn ? l.anchorWordEnglish : l.anchorWordTamil,
      symbol: l.anchorSymbol,
      isCorrect: false,
    }));

    const combined = [correctOpt, ...wrongOpts];
    return combined.sort((a, b) => a.id.localeCompare(b.id));
  };

  const groupMasteredCount = currentLetterGroup.letters.filter((l: any) =>
    masteredIds.includes(l.id)
  ).length;

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-6 p-3 sm:p-5 relative">
      {showConfetti && <ConfettiCelebration />}

      {/* Navigation Header Bar */}
      <div className="w-full flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToSections}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-300 font-extrabold text-xs sm:text-sm rounded-2xl border-2 border-amber-400/80 shadow-md flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" />
          <span>{isEn ? 'Topics' : 'தலைப்புகள் (Sections)'}</span>
        </button>

        {/* Group Selector Pill List */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-xs sm:max-w-md p-1 bg-slate-900 rounded-2xl border-2 border-slate-800">
          {letterGroups.map((grp: any, idx: number) => {
            const isGrpMastered =
              grp.letters.filter((l: any) => masteredIds.includes(l.id)).length >= grp.letters.length;
            const isCurrent = idx === selectedGroupIndex;

            return (
              <button
                key={grp.key}
                type="button"
                onClick={() => setSelectedGroupIndex(idx)}
                className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1 ${
                  isCurrent
                    ? 'bg-amber-400 text-slate-950 shadow-md scale-105 border border-amber-600'
                    : 'bg-slate-800 text-amber-200 hover:bg-slate-700'
                }`}
              >
                <span>{isEn ? `Group ${idx + 1}` : grp.key.startsWith('vowels') ? `உயிர் ${idx + 1}` : `மெய் ${idx - 2}`}</span>
                {isGrpMastered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Focus Card: Letter Display + Audio + Anchor Object + Mouth Cue */}
      <div className="w-full bg-slate-900 border-4 border-amber-400 rounded-3xl p-5 sm:p-7 shadow-2xl flex flex-col items-center gap-6">
        {/* Banner with Group Info */}
        <div className="w-full bg-slate-950 p-4 rounded-2xl border-2 border-amber-400/80 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-400 text-slate-950 rounded-xl font-black text-xl border border-amber-600 shadow-md">
              {isEn ? 'ABC' : 'எ'}
            </div>
            <div>
              <div className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
                {isEn ? currentLetterGroup.titleEnglish : currentLetterGroup.titleEnglish}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-amber-300">
                {isEn ? currentLetterGroup.titleEnglish : currentLetterGroup.titleTamil}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-amber-400/50">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-black text-amber-200">
              {groupMasteredCount} / {currentLetterGroup.letters.length} {isEn ? 'Mastered' : 'கற்றுவிட்டீர்கள்'}
            </span>
          </div>
        </div>

        {/* Center Stage: Giant Letter & Visual Anchor Object */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {/* Giant Letter Card with Pronunciation Caption */}
          <div className="bg-slate-950 border-4 border-amber-400 rounded-3xl p-6 flex flex-col items-center justify-between gap-4 shadow-xl relative overflow-hidden">
            <div className="text-xs font-black text-amber-400 uppercase tracking-widest bg-slate-900 px-3 py-1 rounded-full border border-amber-400/50 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{isEn ? 'Letter & Sound' : 'எழுத்து + ஒலி வடிவம்'}</span>
            </div>

            {/* Giant Letter Display */}
            <div className="relative my-2 flex items-center justify-center">
              <span className="text-8xl sm:text-9xl font-black text-amber-300 drop-shadow-[0_0_35px_rgba(252,211,77,0.8)] select-none">
                {letterDisplayStr}
              </span>
            </div>

            {/* Phonetic Caption & Audio Button */}
            <div className="w-full flex items-center justify-between gap-2 bg-slate-900 p-3 rounded-2xl border border-amber-400/60">
              <div className="text-left">
                <div className="text-xs font-bold text-slate-400 uppercase">{isEn ? 'Phonetic Sound' : 'ஒலி உச்சரிப்பு'}</div>
                <div className="text-base font-black text-amber-300">
                  {currentLetter.phoneticCaption}
                </div>
              </div>

              <button
                type="button"
                onClick={speakCurrentLetter}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow-md cursor-pointer border border-amber-600 shrink-0 flex items-center gap-1.5 active:scale-95 transition-transform"
              >
                <Volume2 className="w-4 h-4 text-slate-950" />
                <span>{isEn ? 'Listen' : 'உச்சரி'}</span>
              </button>
            </div>
          </div>

          {/* Anchor Object Picture & Mouth Cue Card */}
          <div className="bg-slate-950 border-4 border-amber-400/80 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-xl">
            {/* Real World Object Visual Anchor */}
            <div className="flex items-center gap-4 bg-slate-900 p-3 rounded-2xl border border-amber-400/60">
              <div className="p-2 bg-slate-800 rounded-xl border border-amber-400/50 shrink-0">
                <WordSymbolSvg symbol={currentLetter.anchorSymbol} size={70} />
              </div>
              <div>
                <div className="text-xs uppercase font-extrabold text-amber-400">
                  {isEn ? 'Visual Word Anchor' : 'சொல் பொருத்தம்'}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-300">
                  {isEn ? currentLetter.anchorWordEnglish : currentLetter.anchorWordTamil}
                </div>
                {!isEn && (
                  <div className="text-xs font-bold text-slate-300">
                    {currentLetter.anchorWordEnglish}
                  </div>
                )}
              </div>
            </div>

            {/* Hearing-Impaired Support: Mouth Shape Cue */}
            <MouthShapeCue
              mouthShape={currentLetter.mouthShape}
              descTamil={currentLetter.mouthShapeDescTamil}
              descEnglish={isEn ? currentLetter.mouthShapeDescEnglish : currentLetter.mouthShapeDescEnglish}
              size="md"
            />
          </div>
        </div>

        {/* Task Type Switcher Progress Pills */}
        <div className="w-full bg-slate-950 p-3 rounded-2xl border-2 border-slate-800 flex items-center justify-between gap-2 shadow-inner">
          <div className="text-xs font-black text-amber-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>{isEn ? 'Letter Practice:' : 'எழுத்துப்பயிற்சி:'}</span>
          </div>

          <div className="flex items-center gap-2">
            {[
              { type: 'hear_find', label: isEn ? 'Hear & Find' : 'கேட்டு கண்டுபிடி' },
              { type: 'picture_match', label: isEn ? 'Match Picture' : 'படம் பொருத்து' },
              { type: 'say_it', label: isEn ? 'Say It' : 'சொல்லிப் பாரு' },
            ].map((t) => {
              const isActive = currentTaskType === t.type;
              return (
                <button
                  key={t.type}
                  type="button"
                  onClick={() => setCurrentTaskType(t.type as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/40 border border-amber-600 scale-105'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-amber-200'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kutty Mascot Center Stage */}
        <KuttyMascot
          pose={kuttyPose}
          speechTextTamil={kuttySpeech}
          autoSpeak={false}
          size={120}
          captionsEnabled={captionsEnabled}
          onTap={() => {
            const react = isEn ? 'You are doing amazing! Keep going!' : getRandomPhrase(KUTTY_INTERACTION_PHRASES);
            setKuttySpeech(react);
            setKuttyPose('dance');
            speakText(react, isEn ? 'en' : 'ta');
          }}
        />

        {/* TASK 1: "Hear & Find" */}
        {currentTaskType === 'hear_find' && (
          <div className="w-full flex flex-col items-center gap-5">
            {/* Task Instruction Banner */}
            <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
              <div className="flex items-center gap-2 font-black text-lg sm:text-xl">
                <Sparkles className="w-6 h-6 text-amber-950 shrink-0" />
                <span>{isEn ? 'Listen and tap the correct letter' : 'எழுத்தைக் கேட்டுச் சரியான எழுத்தைத் தொடுங்கள்'}</span>
              </div>

              <button
                type="button"
                onClick={speakCurrentLetter}
                className="px-4 py-2 bg-slate-950 hover:bg-slate-900 text-amber-300 font-extrabold text-xs rounded-xl shadow-lg border-2 border-amber-400 shrink-0 flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-rose-400 animate-bounce" />
                <span>{isEn ? 'Listen Sound' : 'ஒலியைக் கேள்'}</span>
              </button>
            </div>

            {/* Non-Audio Mouth Shape Visual Cue Banner */}
            <div className="w-full bg-slate-950 border-2 border-cyan-400/80 p-3 rounded-2xl flex items-center justify-between gap-3 text-cyan-200 font-black text-xs shadow-inner">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-cyan-400" />
                <span>{isEn ? 'Visual Mouth Cue:' : 'காட்சிக்குரிய வாய் வடிவம்:'} {isEn ? currentLetter.mouthShapeDescEnglish : currentLetter.mouthShapeDescTamil}</span>
              </div>
              <MouthShapeCue
                mouthShape={currentLetter.mouthShape}
                descTamil=""
                descEnglish=""
                size="sm"
              />
            </div>

            {/* Letter Cards Grid */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4">
              {getHearFindOptions().map((letterObj) => {
                const isSelected = selectedOptionId === letterObj.id;
                const isCorrect = letterObj.id === currentLetter.id;

                return (
                  <button
                    key={letterObj.id}
                    type="button"
                    onClick={() => handleHearFindSelect(letterObj)}
                    className={`p-6 rounded-3xl border-4 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-2 min-h-[140px] shadow-lg active:scale-95 ${
                      isSelected && isCorrect
                        ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 ring-8 ring-emerald-400 scale-105 z-10'
                        : isSelected && !isCorrect
                        ? 'bg-rose-100 dark:bg-rose-950 border-rose-500 ring-4 ring-rose-400 scale-95'
                        : 'bg-slate-950 border-amber-400/80 hover:border-amber-300 hover:scale-105'
                    }`}
                  >
                    <span className="text-6xl sm:text-7xl font-black text-amber-300">
                      {isEn ? letterObj.letterDisplay : letterObj.letterTamil}
                    </span>
                    <span className="text-xs font-bold text-slate-300">
                      {letterObj.phoneticCaption}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}



        {/* TASK 3: "Which Picture Matches?" */}
        {currentTaskType === 'picture_match' && (
          <div className="w-full flex flex-col items-center gap-5">
            <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-xl flex items-center justify-center gap-2 shadow-xl">
              <Sparkles className="w-6 h-6 text-amber-950 animate-bounce shrink-0" />
              <span>
                {isEn ? `Which picture matches letter "${letterDisplayStr}"?` : `"${currentLetter.letterTamil}" என்ற ஒலியில் தொடங்கும் படம் எது?`}
              </span>
            </div>

            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4">
              {getPictureMatchOptions().map((opt) => {
                const isSelected = selectedOptionId === opt.id;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handlePictureMatchSelect(opt)}
                    className={`p-4 rounded-3xl border-4 transition-all duration-200 cursor-pointer flex flex-col items-center justify-between gap-3 min-h-[170px] shadow-lg active:scale-95 ${
                      isSelected && opt.isCorrect
                        ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 ring-8 ring-emerald-400 scale-105 z-10'
                        : isSelected && !opt.isCorrect
                        ? 'bg-rose-100 dark:bg-rose-950 border-rose-500 ring-4 ring-rose-400 scale-95'
                        : 'bg-slate-950 border-amber-400/80 hover:border-amber-300 hover:scale-105'
                    }`}
                  >
                    <div className="my-2 flex items-center justify-center">
                      <WordSymbolSvg symbol={opt.symbol} size={75} />
                    </div>
                    <div className="w-full bg-slate-900 text-amber-300 font-extrabold text-xs sm:text-sm py-2 px-2 rounded-xl border border-amber-400/80 text-center whitespace-nowrap overflow-visible leading-tight">
                      {opt.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TASK 4: "Say It" */}
        {currentTaskType === 'say_it' && (
          <SayItTask
            instructionTamil={isEn ? `Say letter "${letterDisplayStr}" aloud` : `"${currentLetter.letterTamil}" என்று சொல்லிப் பாருங்கள்`}
            data={{
              targetWord: letterDisplayStr,
              phoneticsHint: currentLetter.phoneticCaption,
            }}
            targetWordTamil={letterDisplayStr}
            symbol={currentLetter.anchorSymbol}
            languageTrack={languageTrack}
            onSuccess={() => handleAdvanceTask()}
            onIncorrect={() => {}}
            bigVisualMode={bigVisualMode}
          />
        )}
      </div>

      {/* Quick Level Complete Game */}
      {showQuickGame && (
        <QuickLevelGame
          languageTrack={languageTrack}
          categoryTitle={currentLetterGroup.titleTamil}
          onComplete={() => {
            setShowQuickGame(false);
          }}
          onClose={() => {
            setShowQuickGame(false);
          }}
        />
      )}

      {/* Group Mastery Completion Celebration Modal */}
      {showGroupCompletionModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-4 border-amber-400 rounded-3xl p-6 sm:p-8 max-w-lg w-full flex flex-col items-center text-center gap-6 shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="p-4 bg-amber-400 text-slate-950 rounded-2xl border-2 border-amber-600 shadow-xl animate-bounce">
              <Trophy className="w-14 h-14 text-slate-950" />
            </div>

            <div>
              <div className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
                {isEn ? 'Group Completed!' : 'தொகுதி தேர்ச்சி பெறப்பட்டது!'}
              </div>
              <h2 className="text-3xl font-black text-amber-300 mt-1">
                {isEn ? currentLetterGroup.titleEnglish : currentLetterGroup.titleTamil} {isEn ? 'Mastered!' : 'வெற்றியடைந்தது!'}
              </h2>
              <p className="text-sm font-bold text-slate-300 mt-2">
                {isEn ? 'You learned all letters in this group!' : 'இந்தத் தொகுதியில் உள்ள அனைத்து எழுத்துக்களையும் சிறப்பாகக் கற்றுவிட்டீர்கள்!'}
              </p>
            </div>

            <div className="w-full flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowGroupCompletionModal(false);
                  onLaunchLetterMiniGame(currentLetterGroup);
                }}
                className="w-full py-4 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-lg rounded-2xl shadow-xl transition-transform active:scale-95 border-2 border-emerald-300 flex items-center justify-center gap-2 cursor-pointer animate-pulse"
              >
                <Trophy className="w-6 h-6 text-slate-950" />
                <span>{isEn ? 'Play Bonus Game' : 'சிறப்பு விளையாட்டு விளையாடு'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowGroupCompletionModal(false);
                  if (selectedGroupIndex < letterGroups.length - 1) {
                    setSelectedGroupIndex((prev) => prev + 1);
                  } else {
                    onBackToSections();
                  }
                }}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-amber-300 font-extrabold text-sm rounded-2xl border border-amber-400/60 shadow-md cursor-pointer"
              >
                {isEn ? 'Next Group' : 'அடுத்தத் தொகுதிக்குச் செல்'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
