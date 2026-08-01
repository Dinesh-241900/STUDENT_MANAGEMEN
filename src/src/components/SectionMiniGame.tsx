import React, { useState, useEffect } from 'react';
import { TopicSection } from '../data/wordsData';
import { TamilWord } from '../types';
import { WordSymbolSvg, KuttySvg } from '../utils/svgIllustrations';
import { playSoundFx, speakTamil } from '../utils/speechSynth';
import { Volume2, VolumeX, Sparkles, CheckCircle2, RotateCcw, Trophy, ArrowRight, Star } from 'lucide-react';
import { ConfettiCelebration } from './ConfettiCelebration';

interface SectionMiniGameProps {
  section: TopicSection;
  sectionWords: TamilWord[];
  onCompleteGame: (badgeId: string) => void;
  onClose: () => void;
}

export const SectionMiniGame: React.FC<SectionMiniGameProps> = ({
  section,
  sectionWords,
  onCompleteGame,
  onClose,
}) => {
  const [activeGameType, setActiveGameType] = useState<'memory' | 'sort' | 'sequence'>('memory');
  const [soundMuted, setSoundMuted] = useState(false);
  const [isGameCompleted, setIsGameCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // MEMORY GAME STATE
  const [cards, setCards] = useState<{ id: number; wordId: string; symbol: string; labelTamil: string; isFlipped: boolean; isMatched: boolean }[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);

  // SORT GAME STATE
  const [sortItems, setSortItems] = useState<{ id: string; symbol: string; labelTamil: string; isCorrectCategory: boolean; placed: boolean }[]>([]);
  const [scoreCount, setScoreCount] = useState(0);

  // SEQUENCE GAME STATE
  const [seqItems, setSeqItems] = useState<{ id: string; symbol: string; labelTamil: string; order: number }[]>([]);
  const [currentSeqStep, setCurrentSeqStep] = useState(0);

  // Initialize selected game
  useEffect(() => {
    startNewGame(activeGameType);
  }, [activeGameType, sectionWords]);

  const startNewGame = (type: 'memory' | 'sort' | 'sequence') => {
    setIsGameCompleted(false);
    setShowConfetti(false);
    setSelectedCards([]);

    if (type === 'memory') {
      // Create duplicate cards for section words
      const subWords = sectionWords.slice(0, 3);
      const deck: { id: number; wordId: string; symbol: string; labelTamil: string; isFlipped: boolean; isMatched: boolean }[] = [];
      let idx = 0;
      subWords.forEach((w) => {
        deck.push({ id: idx++, wordId: w.id, symbol: w.svgSymbol, labelTamil: w.wordTamil, isFlipped: false, isMatched: false });
        deck.push({ id: idx++, wordId: w.id, symbol: w.svgSymbol, labelTamil: w.wordTamil, isFlipped: false, isMatched: false });
      });
      // Shuffle deck
      deck.sort(() => Math.random() - 0.5);
      setCards(deck);
    } else if (type === 'sort') {
      // Items to sort into section basket
      const items = sectionWords.map((w) => ({
        id: w.id,
        symbol: w.svgSymbol,
        labelTamil: w.wordTamil,
        isCorrectCategory: true,
        placed: false,
      }));
      setSortItems(items);
      setScoreCount(0);
    } else if (type === 'sequence') {
      // Order items 1, 2, 3
      const subWords = sectionWords.slice(0, 3).map((w, index) => ({
        id: w.id,
        symbol: w.svgSymbol,
        labelTamil: w.wordTamil,
        order: index + 1,
      }));
      setSeqItems(subWords.sort(() => Math.random() - 0.5));
      setCurrentSeqStep(0);
    }
  };

  const handleSpeechCue = (text: string) => {
    if (!soundMuted) {
      speakTamil(text);
    }
  };

  // 1. MEMORY MATCH HANDLER
  const handleCardClick = (cardIdx: number) => {
    const card = cards[cardIdx];
    if (card.isFlipped || card.isMatched || selectedCards.length >= 2) return;

    const newCards = [...cards];
    newCards[cardIdx].isFlipped = true;
    setCards(newCards);

    const newSelected = [...selectedCards, cardIdx];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      const idx1 = newSelected[0];
      const idx2 = newSelected[1];

      if (cards[idx1].wordId === cards[idx2].wordId) {
        // MATCH FOUND!
        if (!soundMuted) playSoundFx('correct');
        handleSpeechCue(`அருமை! ${cards[idx1].labelTamil}`);
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === idx1 || i === idx2 ? { ...c, isMatched: true } : c))
          );
          setSelectedCards([]);

          // Check if all matched
          const remaining = cards.filter((c, i) => !c.isMatched && i !== idx1 && i !== idx2);
          if (remaining.length === 0) {
            triggerWin();
          }
        }, 600);
      } else {
        // NO MATCH
        if (!soundMuted) playSoundFx('wrong');
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) => (i === idx1 || i === idx2 ? { ...c, isFlipped: false } : c))
          );
          setSelectedCards([]);
        }, 1000);
      }
    }
  };

  // 2. SORTING GAME HANDLER
  const handleSortItemTap = (itemId: string) => {
    const item = sortItems.find((it) => it.id === itemId);
    if (!item || item.placed) return;

    if (!soundMuted) playSoundFx('correct');
    handleSpeechCue(`சரியான இடம்! ${item.labelTamil}`);

    const updated = sortItems.map((it) => (it.id === itemId ? { ...it, placed: true } : it));
    setSortItems(updated);

    const newCount = scoreCount + 1;
    setScoreCount(newCount);

    if (newCount >= sortItems.length) {
      triggerWin();
    }
  };

  // 3. SEQUENCE GAME HANDLER
  const handleSeqItemTap = (item: { id: string; symbol: string; labelTamil: string; order: number }) => {
    if (item.order === currentSeqStep + 1) {
      if (!soundMuted) playSoundFx('correct');
      handleSpeechCue(`சரி! ${item.labelTamil}`);

      const nextStep = currentSeqStep + 1;
      setCurrentSeqStep(nextStep);

      if (nextStep >= seqItems.length) {
        triggerWin();
      }
    } else {
      if (!soundMuted) playSoundFx('wrong');
    }
  };

  const triggerWin = () => {
    setIsGameCompleted(true);
    setShowConfetti(true);
    if (!soundMuted) playSoundFx('mastery_fanfare');
    handleSpeechCue(`வாழ்த்துகள்! ${section.titleTamil} விளையாட்டை வென்றுவிட்டீர்கள்!`);
  };

  const handleClaimBadge = () => {
    onCompleteGame(section.id);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {showConfetti && <ConfettiCelebration />}

      <div className="w-full max-w-3xl bg-slate-900 border-4 border-amber-400 rounded-3xl p-5 sm:p-8 shadow-2xl flex flex-col gap-6 text-slate-100 relative">
        {/* Top Header & Accessibility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${section.colorClass} shadow-md`}>
              <WordSymbolSvg symbol={section.iconSymbol} size={48} />
            </div>
            <div>
              <div className="text-xs uppercase font-extrabold text-amber-400 tracking-wider">
                சிறப்பு விளையாட்டு (Bonus Mini-Game)
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-amber-300">
                {section.titleTamil} - {section.titleEnglish}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Audio Toggle button */}
            <button
              type="button"
              onClick={() => setSoundMuted(!soundMuted)}
              className={`p-3 rounded-2xl border-2 transition-transform active:scale-95 flex items-center gap-2 font-bold text-sm cursor-pointer ${
                soundMuted
                  ? 'bg-rose-950 text-rose-300 border-rose-500'
                  : 'bg-emerald-950 text-emerald-300 border-emerald-500'
              }`}
            >
              {soundMuted ? <VolumeX className="w-6 h-6 text-rose-400" /> : <Volume2 className="w-6 h-6 text-emerald-400" />}
              <span className="hidden sm:inline">{soundMuted ? 'ஒலி அணைக்கப்பட்டது (Muted)' : 'ஒலி இயங்குகிறது'}</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-2xl border-2 border-slate-600 transition-transform active:scale-95 cursor-pointer"
            >
              மூடு (Close)
            </button>
          </div>
        </div>

        {/* Game Mode Picker Tabs */}
        {!isGameCompleted && (
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              type="button"
              onClick={() => setActiveGameType('memory')}
              className={`px-4 py-2.5 rounded-2xl font-extrabold text-sm sm:text-base border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeGameType === 'memory'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg scale-105'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              <Sparkles className="w-5 h-5 text-amber-950" />
              <span>1. பொருத்து விளையாட்டு (Matching Pairs)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveGameType('sort')}
              className={`px-4 py-2.5 rounded-2xl font-extrabold text-sm sm:text-base border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeGameType === 'sort'
                  ? 'bg-sky-400 text-slate-950 border-sky-300 shadow-lg scale-105'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-sky-400/50'
              }`}
            >
              <Trophy className="w-5 h-5 text-sky-950" />
              <span>2. சரியான இடத்தில் வை (Sort Basket)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveGameType('sequence')}
              className={`px-4 py-2.5 rounded-2xl font-extrabold text-sm sm:text-base border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeGameType === 'sequence'
                  ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-lg scale-105'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-emerald-400/50'
              }`}
            >
              <ArrowRight className="w-5 h-5 text-emerald-950" />
              <span>3. வரிசைப்படுத்து (Put in Order)</span>
            </button>
          </div>
        )}

        {/* Visual Instructions Banner (Accessibility: Pure Visual Cues) */}
        {!isGameCompleted && (
          <div className="bg-slate-800/90 border-2 border-amber-400/80 p-3 rounded-2xl flex items-center justify-between gap-2 text-amber-300 font-extrabold text-sm sm:text-base shadow-inner">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
              <span>
                {activeGameType === 'memory' && 'ஜோடிப் படங்களைத் தொட்டுப் பொருத்துங்கள்! (Tap cards to find pairs)'}
                {activeGameType === 'sort' && 'ஒவ்வொரு படத்தையும் தொட்டு கூடையில் சேருங்கள்! (Tap images into the basket)'}
                {activeGameType === 'sequence' && 'வரிசைப்படி 1, 2, 3 படங்களைத் தொடுங்கள்! (Tap images in order 1, 2, 3)'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => startNewGame(activeGameType)}
              className="p-2 bg-slate-900 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-600 transition-transform active:scale-95 cursor-pointer flex items-center gap-1 text-xs"
            >
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>மீண்டும்</span>
            </button>
          </div>
        )}

        {/* GAME CONTENT CANVAS */}
        {!isGameCompleted ? (
          <div className="min-h-[280px] sm:min-h-[340px] flex items-center justify-center p-2">
            {/* 1. MEMORY MATCH GAME */}
            {activeGameType === 'memory' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full max-w-xl">
                {cards.map((card, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleCardClick(index)}
                    className={`h-28 sm:h-36 rounded-3xl border-4 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center p-2 shadow-xl active:scale-95 ${
                      card.isFlipped || card.isMatched
                        ? 'bg-amber-100 dark:bg-slate-800 border-amber-400 scale-100 ring-4 ring-amber-400/50'
                        : 'bg-slate-800 border-slate-600 hover:border-amber-400'
                    }`}
                  >
                    {card.isFlipped || card.isMatched ? (
                      <>
                        <WordSymbolSvg symbol={card.symbol} size={64} />
                        <span className="text-slate-900 dark:text-amber-300 font-extrabold text-xs sm:text-sm mt-1 whitespace-nowrap overflow-visible">
                          {card.labelTamil}
                        </span>
                        {card.isMatched && (
                          <CheckCircle2 className="w-6 h-6 text-emerald-500 absolute top-2 right-2 animate-bounce" />
                        )}
                      </>
                    ) : (
                      <div className="flex flex-col items-center gap-1 opacity-80">
                        <KuttySvg size={50} pose="idle" />
                        <span className="text-amber-400 font-bold text-xs">தொடு (Tap)</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* 2. BASKET SORT GAME */}
            {activeGameType === 'sort' && (
              <div className="flex flex-col items-center gap-6 w-full">
                {/* Available Items */}
                <div className="flex flex-wrap gap-4 justify-center">
                  {sortItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={item.placed}
                      onClick={() => handleSortItemTap(item.id)}
                      className={`p-4 rounded-3xl border-4 transition-all duration-300 flex flex-col items-center justify-center bg-slate-800 shadow-xl ${
                        item.placed
                          ? 'opacity-30 border-slate-700 scale-90'
                          : 'border-amber-400 hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-amber-400/40 animate-pulse'
                      }`}
                    >
                      <WordSymbolSvg symbol={item.symbol} size={70} />
                      <span className="text-amber-300 font-extrabold text-sm mt-1">{item.labelTamil}</span>
                    </button>
                  ))}
                </div>

                {/* Target Section Basket */}
                <div className="w-full max-w-md bg-gradient-to-r from-amber-900/60 to-orange-900/60 border-4 border-dashed border-amber-400 rounded-3xl p-6 flex flex-col items-center gap-3 shadow-2xl">
                  <div className="flex items-center gap-2 text-amber-300 font-black text-lg sm:text-xl">
                    <Trophy className="w-7 h-7 text-amber-400 animate-bounce" />
                    <span>{section.titleTamil} கூடை (Section Basket)</span>
                  </div>
                  <div className="text-xs text-amber-200/90 font-bold text-center">
                    படங்களைத் தொட்டு இந்த அழகான கூடையில் நிரப்புங்கள்! ({scoreCount} / {sortItems.length})
                  </div>
                  <div className="w-full bg-slate-950 h-4 rounded-full overflow-hidden border border-amber-400/50">
                    <div
                      className="bg-amber-400 h-full transition-all duration-500"
                      style={{ width: `${(scoreCount / sortItems.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 3. SEQUENCE GAME */}
            {activeGameType === 'sequence' && (
              <div className="flex flex-col items-center gap-6 w-full">
                {/* Target Slots */}
                <div className="flex gap-3 sm:gap-6 justify-center">
                  {seqItems.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-24 sm:w-32 h-28 sm:h-36 rounded-3xl border-4 border-dashed flex flex-col items-center justify-center p-2 transition-all ${
                        idx < currentSeqStep
                          ? 'bg-emerald-950/80 border-emerald-400'
                          : idx === currentSeqStep
                          ? 'bg-amber-950/80 border-amber-400 animate-pulse'
                          : 'bg-slate-900 border-slate-700 opacity-60'
                      }`}
                    >
                      <span className="text-xl font-black text-amber-400">வரிசை {idx + 1}</span>
                      {idx < currentSeqStep && (
                        <CheckCircle2 className="w-8 h-8 text-emerald-400 mt-2 animate-bounce" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Tappable Sequence Options */}
                <div className="flex flex-wrap gap-4 justify-center">
                  {seqItems.map((item) => {
                    const isCompleted = item.order <= currentSeqStep;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isCompleted}
                        onClick={() => handleSeqItemTap(item)}
                        className={`p-4 rounded-3xl border-4 transition-all duration-300 flex flex-col items-center justify-center bg-slate-800 shadow-xl ${
                          isCompleted
                            ? 'opacity-30 border-slate-700 scale-90'
                            : 'border-emerald-400 hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-emerald-400/40'
                        }`}
                      >
                        <WordSymbolSvg symbol={item.symbol} size={64} />
                        <span className="text-emerald-300 font-extrabold text-sm mt-1">{item.labelTamil}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* WIN CELEBRATION & BADGE REWARD SCREEN */
          <div className="flex flex-col items-center justify-center gap-6 py-6 text-center animate-fade-in">
            <div className="relative">
              <KuttySvg size={150} pose="dance" />
              <div className="absolute -top-4 -right-4 p-3 bg-amber-400 text-slate-950 rounded-full border-2 border-slate-950 shadow-xl animate-bounce">
                <Star className="w-8 h-8 fill-amber-950" />
              </div>
            </div>

            <div>
              <div className="text-sm uppercase font-black text-amber-400 tracking-wider">
                வெற்றி பெறப்பட்டது! (Game Completed!)
              </div>
              <h3 className="text-3xl sm:text-4xl font-black text-amber-300 mt-1">
                {section.titleTamil} சிறப்பு பேட்ஜ் பெறப்பட்டது!
              </h3>
              <p className="text-base text-slate-200 mt-2 font-extrabold max-w-lg mx-auto">
                அற்புதம்! முழுப் பிரிவுச் சொற்களையும் கற்று, சிறப்பு விளையாட்டையும் வென்றுவிட்டீர்கள்!
              </p>
            </div>

            {/* Special Completion Badge Badge Display */}
            <div className="p-6 bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 rounded-3xl border-4 border-amber-300 shadow-2xl flex flex-col items-center gap-2 max-w-xs scale-105">
              <Trophy className="w-14 h-14 text-slate-950 animate-bounce" />
              <div className="text-xs uppercase font-black tracking-widest text-slate-900">
                நிறைவு பேட்ஜ் (Completion Badge)
              </div>
              <div className="text-2xl font-black text-slate-950">
                {section.badgeTitleTamil}
              </div>
              <div className="text-xs font-bold text-slate-900">
                {section.badgeTitleEnglish}
              </div>
            </div>

            <button
              type="button"
              onClick={handleClaimBadge}
              className="px-8 py-4 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xl rounded-2xl shadow-2xl transition-transform active:scale-95 border-4 border-emerald-600 flex items-center gap-3 cursor-pointer"
            >
              <Sparkles className="w-7 h-7 text-slate-950" />
              <span>பேட்ஜை ஏற்றுக்கொள் (Claim Badge)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
