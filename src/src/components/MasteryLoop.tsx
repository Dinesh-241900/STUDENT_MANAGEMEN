import React, { useState, useEffect, useRef } from 'react';
import { TamilWord, ChildProfile } from '../types';
import { KuttyMascot } from './KuttyMascot';
import { FindItTask } from './tasks/FindItTask';
import { MatchSoundTask } from './tasks/MatchSoundTask';
import { OddOneOutTask } from './tasks/OddOneOutTask';
import { RhythmTask } from './tasks/RhythmTask';
import { SayItTask } from './tasks/SayItTask';
import { PuzzleTask } from './tasks/PuzzleTask';
import { MemoryTask } from './tasks/MemoryTask';
import { EchoRepeatTask } from './tasks/EchoRepeatTask';
import { LookSayTask } from './tasks/LookSayTask';
import { SentenceChallengeTask } from './tasks/SentenceChallengeTask';
import { ColorFillTask } from './tasks/ColorFillTask';
import { QuickLevelGame } from './QuickLevelGame';
import { getTasksForWordAndLevel } from '../utils/taskGenerator';
import { MasteryCelebration } from './MasteryCelebration';
import { RewardModal } from './RewardModal';
import { ConfettiCelebration } from './ConfettiCelebration';
import { useKuttyVoice } from '../hooks/useKuttyVoice';
import {
  playSoundFx,
  KUTTY_PRAISE_PHRASES,
  KUTTY_ENCOURAGE_PHRASES,
  KUTTY_INTERACTION_PHRASES,
  KUTTY_INACTIVITY_PHRASES,
  getRandomPhrase,
} from '../utils/speechSynth';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { Volume2, CheckCircle, Sparkles } from 'lucide-react';

interface MasteryLoopProps {
  targetWord: TamilWord;
  activeChild: ChildProfile;
  languageTrack?: 'tamil' | 'english';
  currentLevel?: number;
  onMasteredWord: (wordId: string, rewardType: string, reaction: string) => void;
  bigVisualMode?: boolean;
  captionsEnabled?: boolean;
}

export const MasteryLoop: React.FC<MasteryLoopProps> = ({
  targetWord,
  activeChild,
  languageTrack = 'tamil',
  currentLevel = 1,
  onMasteredWord,
  bigVisualMode = false,
  captionsEnabled = true,
}) => {
  const isEn = languageTrack === 'english';
  const langCode = isEn ? 'en' : 'ta';

  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [showQuickGame, setShowQuickGame] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [recommendedReward, setRecommendedReward] = useState<'video' | 'sticker' | 'animation' | 'music'>('sticker');

  // Generate dynamic tasks based on level and language track
  const levelGeneratedTasks = getTasksForWordAndLevel(targetWord, currentLevel, (languageTrack || 'tamil') as 'tamil' | 'english');
  const taskPool = levelGeneratedTasks.length > 0 ? levelGeneratedTasks : targetWord.tasks;

  const totalTasks = Math.min(3, taskPool.length);
  const activeTask = taskPool[currentTaskIndex];

  // Voice synthesis hook
  const { utter } = useKuttyVoice();

  const displayWord = isEn ? targetWord.wordTransliteration : targetWord.wordTamil;

  // Dynamic Kutty state
  const [kuttyPose, setKuttyPose] = useState<'idle' | 'happy' | 'soar' | 'tilt' | 'dance'>('idle');
  const [kuttySpeech, setKuttySpeech] = useState<string>(
    isEn
      ? `Today we are learning "${displayWord}"!`
      : `இன்று நாம் "${targetWord.wordTamil}" வார்த்தையைக் கற்போம்!`
  );

  // Inactivity timer ref
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);

  const resetInactivityTimer = () => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    inactivityTimerRef.current = setTimeout(() => {
      // Inactive for 7 seconds -> Kutty prompts child
      const prompt = isEn ? "Keep going! You can do it!" : getRandomPhrase(KUTTY_INACTIVITY_PHRASES);
      setKuttyPose('tilt');
      setKuttySpeech(prompt);
      utter(prompt, langCode);
    }, 7000);
  };

  useEffect(() => {
    // Set initial speech when task changes
    const mascotSpeechLines = isEn
      ? [
          `Today we are learning "${displayWord}"!`,
          `Great! Next task for "${displayWord}"!`,
          `Final exercise! Almost mastered "${displayWord}"!`,
        ]
      : [
          `இன்று நாம் "${targetWord.wordTamil}" வார்த்தையைக் கற்போம்!`,
          `அருமை! அடுத்து "${targetWord.wordTamil}" பயிற்சி 2!`,
          `கடைசிப் பயிற்சி! "${targetWord.wordTamil}" வார்த்தை கைவரப் போகிறது!`,
        ];
    const initialSpeech = mascotSpeechLines[currentTaskIndex] || mascotSpeechLines[0];
    setKuttySpeech(initialSpeech);
    setKuttyPose(currentTaskIndex === 0 ? 'dance' : 'happy');
    utter(initialSpeech, langCode);

    resetInactivityTimer();

    return () => {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
    };
  }, [currentTaskIndex, targetWord, utter, isEn]);

  // Handler for user interaction (taps)
  const handleUserTap = () => {
    resetInactivityTimer();
  };

  const handleKuttyInteraction = () => {
    resetInactivityTimer();
    const phrase = isEn
      ? getRandomPhrase(['You are doing great!', 'Let us keep learning!', 'Wonderful job!'])
      : getRandomPhrase(KUTTY_INTERACTION_PHRASES);
    setKuttySpeech(phrase);
    setKuttyPose('dance');
    utter(phrase);
  };

  const handleTaskSuccess = async (responseTimeMs: number) => {
    resetInactivityTimer();

    // Trigger full Kutty Dance celebration (Voice + Confetti + Sound + Reward) together!
    const praise = isEn
      ? getRandomPhrase(['Great job!', 'Awesome!', 'Well done!', 'Fantastic!'])
      : getRandomPhrase(KUTTY_PRAISE_PHRASES);
    setKuttyPose('dance');
    setKuttySpeech(praise);

    setShowConfetti(true);
    playSoundFx('correct');
    utter(praise);

    setTimeout(() => {
      setShowConfetti(false);
    }, 2800);

    // If more tasks remain in loop for this word
    if (currentTaskIndex < totalTasks - 1) {
      setTimeout(() => {
        setCurrentTaskIndex((prev) => prev + 1);
      }, 1600);
    } else {
      // Word is fully mastered! Request contextual bandit recommendation
      try {
        const res = await fetch('/api/bandit/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ childId: activeChild.id }),
        });
        const banditData = await res.json();
        setRecommendedReward(banditData.recommendedReward || 'sticker');
      } catch (err) {
        setRecommendedReward('sticker');
      }

      setTimeout(() => {
        setShowQuickGame(true);
      }, 1600);
    }
  };

  const handleTaskIncorrect = () => {
    resetInactivityTimer();

    const encourage = isEn
      ? getRandomPhrase(['Try again!', 'Keep going!', 'You can do it!'])
      : getRandomPhrase(KUTTY_ENCOURAGE_PHRASES);
    setKuttyPose('tilt');
    setKuttySpeech(encourage);
    playSoundFx('wrong');
    utter(encourage);
  };

  const handleCelebrationContinue = () => {
    setShowCelebration(false);
    setShowRewardModal(true);
  };

  const handleCompleteRewardModal = (reaction: 'happy' | 'neutral' | 'sad') => {
    setShowRewardModal(false);
    setCurrentTaskIndex(0);
    onMasteredWord(targetWord.id, recommendedReward, reaction);
  };

  return (
    <div
      onClick={handleUserTap}
      className="w-full max-w-4xl mx-auto flex flex-col items-center gap-6 p-4 relative"
    >
      {/* Confetti Explosion on Correct Answer */}
      {showConfetti && <ConfettiCelebration />}

      {/* Target Word Focus Banner */}
      <div className="w-full bg-slate-900 border-4 border-amber-400 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-800 rounded-2xl border-2 border-amber-400/80 shadow-md">
            <WordSymbolSvg symbol={targetWord.svgSymbol} size={70} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <div className="text-xs uppercase tracking-wider font-extrabold text-amber-400">
                {isEn ? 'Target English Word' : 'தற்போதைய கற்றல் (Target Tamil Word)'}
              </div>
              <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-black text-xs rounded-full border border-amber-600 shadow-sm">
                {isEn ? `Lvl ${currentLevel}` : `நிலை ${currentLevel}`}
              </span>
            </div>
            {/* Primary Word Script with High Contrast */}
            <h1 className="text-4xl sm:text-5xl font-black text-amber-300 tracking-wide mt-0.5 drop-shadow">
              {isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            </h1>
            {/* Transliteration */}
            <div className="text-xs font-bold text-slate-200 mt-0.5">
              {isEn
                ? (targetWord.meaningEnglish || targetWord.wordTransliteration)
                : `${targetWord.wordTransliteration} • ${targetWord.meaningTamil}`}
            </div>

            {/* Letter-to-word connection reinforcement */}
            {!isEn && activeChild?.masteredWordIds?.some((id) => id.includes(targetWord.wordTamil.charAt(0))) && (
              <div className="mt-2 inline-flex items-center gap-1.5 bg-emerald-950/90 border border-emerald-400/80 px-3 py-1 rounded-full text-xs font-black text-emerald-300 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>எழுத்துத் தொடர்பு: முதல் எழுத்து '{targetWord.wordTamil.charAt(0)}' நீங்கள் கற்றது!</span>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            handleUserTap();
            utter(isEn ? targetWord.wordTransliteration : targetWord.wordTamil);
          }}
          className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base rounded-2xl shadow-lg flex items-center gap-2 cursor-pointer transition-transform active:scale-95 border-2 border-amber-600"
        >
          <Volume2 className="w-5 h-5 text-slate-950" />
          <span>{isEn ? 'Pronounce' : 'ஒலி வடிவம் (Pronounce)'}</span>
        </button>
      </div>

      {/* Task Progress Bar */}
      <div className="w-full max-w-2xl bg-slate-900 px-6 py-3 rounded-2xl border-2 border-slate-700 flex items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2 text-xs font-extrabold text-amber-300">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{isEn ? 'Word Mastery Progress' : 'வார்த்தை தேர்ச்சி நிலை'}: {currentTaskIndex + 1} / {totalTasks}</span>
        </div>
        <div className="flex items-center gap-2">
          {Array.from({ length: totalTasks }).map((_, i) => (
            <div
              key={i}
              className={`w-8 h-3 rounded-full transition-all ${
                i < currentTaskIndex
                  ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)] border border-emerald-300'
                  : i === currentTaskIndex
                  ? 'bg-amber-400 animate-pulse border border-amber-300'
                  : 'bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Kutty Mascot Center Stage with Cute Dance & Concurrent Voice */}
      <KuttyMascot
        pose={kuttyPose}
        speechTextTamil={kuttySpeech}
        autoSpeak={false}
        size={130}
        captionsEnabled={captionsEnabled}
        onTap={() => {
          handleUserTap();
          const react = isEn ? 'You are doing great! Let us keep learning!' : getRandomPhrase(KUTTY_INTERACTION_PHRASES);
          setKuttySpeech(react);
          setKuttyPose('dance');
          utter(react);
        }}
      />

      {/* Active Task Type Component */}
      <div className="w-full">
        {activeTask?.type === 'find_it' && (
          <FindItTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onIncorrect={handleTaskIncorrect}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'match_sound' && (
          <MatchSoundTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onIncorrect={handleTaskIncorrect}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}



        {activeTask?.type === 'odd_one_out' && (
          <OddOneOutTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onIncorrect={handleTaskIncorrect}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'rhythm' && (
          <RhythmTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'say_it' && (
          <SayItTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            symbol={targetWord.svgSymbol}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'puzzle' && (
          <PuzzleTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            symbol={targetWord.svgSymbol}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'memory' && (
          <MemoryTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            symbol={targetWord.svgSymbol}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'echo_repeat' && (
          <EchoRepeatTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            symbol={targetWord.svgSymbol}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'look_say' && (
          <LookSayTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            symbol={targetWord.svgSymbol}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'sentence_challenge' && (
          <SentenceChallengeTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            symbol={targetWord.svgSymbol}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}

        {activeTask?.type === 'color_fill' && (
          <ColorFillTask
            instructionTamil={isEn ? (activeTask.instructionEnglishTranslit || activeTask.instructionTamil) : activeTask.instructionTamil}
            data={activeTask.data}
            targetWordTamil={isEn ? targetWord.wordTransliteration : targetWord.wordTamil}
            symbol={targetWord.svgSymbol}
            languageTrack={languageTrack}
            onSuccess={handleTaskSuccess}
            onUserTap={handleUserTap}
            bigVisualMode={bigVisualMode}
          />
        )}


      </div>

      {/* Celebration & Reward Modals */}
      {showQuickGame && (
        <QuickLevelGame
          languageTrack={languageTrack}
          categoryTitle={targetWord.category}
          targetWord={targetWord}
          captionsEnabled={captionsEnabled}
          onComplete={() => {
            setShowQuickGame(false);
            setShowCelebration(true);
          }}
          onClose={() => {
            setShowQuickGame(false);
            setShowCelebration(true);
          }}
        />
      )}

      {showCelebration && (
        <MasteryCelebration
          wordTamil={targetWord.wordTamil}
          wordTransliteration={targetWord.wordTransliteration}
          symbol={targetWord.svgSymbol}
          languageTrack={languageTrack}
          onContinue={handleCelebrationContinue}
          captionsEnabled={captionsEnabled}
        />
      )}

      {showRewardModal && (
        <RewardModal
          rewardType={recommendedReward}
          wordTamil={targetWord.wordTamil}
          languageTrack={languageTrack}
          onCompleteReward={handleCompleteRewardModal}
        />
      )}
    </div>
  );
};
