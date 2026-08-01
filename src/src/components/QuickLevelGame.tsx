import React, { useState, useEffect } from 'react';
import { WordSymbolSvg } from '../utils/svgIllustrations';
import { KuttyMascot } from './KuttyMascot';
import { playSoundFx, speakText } from '../utils/speechSynth';
import { TamilWord } from '../types';
import { Sparkles, CheckCircle2, Volume2, MoveRight, HelpCircle, Flame, ArrowRight } from 'lucide-react';

export type QuickGameType =
  | 'one_tap_match'
  | 'spot_odd'
  | 'basket_drag'
  | 'swipe_wrong'
  | 'connect_match'
  | 'tap_color';

interface QuickLevelGameProps {
  languageTrack?: 'tamil' | 'english';
  categoryTitle?: string;
  targetWord?: TamilWord;
  onComplete: (gameType: QuickGameType) => void;
  onClose?: () => void;
  forcedGameType?: QuickGameType;
  captionsEnabled?: boolean;
}

interface ObjectItem {
  id: string;
  symbol: string;
  labelTamil: string;
  labelEnglish: string;
  category: 'fruit' | 'animal' | 'object' | 'place' | 'letter';
  colorNameTamil?: string;
  colorNameEnglish?: string;
  colorHex?: string;
}

const SAMPLE_POOL: ObjectItem[] = [
  { id: 'mango', symbol: 'mango', labelTamil: 'மாம்பழம்', labelEnglish: 'Mango', category: 'fruit', colorNameTamil: 'மஞ்சள்', colorNameEnglish: 'Yellow', colorHex: '#f59e0b' },
  { id: 'apple', symbol: 'apple', labelTamil: 'ஆப்பிள்', labelEnglish: 'Apple', category: 'fruit', colorNameTamil: 'சிகப்பு', colorNameEnglish: 'Red', colorHex: '#ef4444' },
  { id: 'banana', symbol: 'banana', labelTamil: 'வாழைப்பழம்', labelEnglish: 'Banana', category: 'fruit', colorNameTamil: 'மஞ்சள்', colorNameEnglish: 'Yellow', colorHex: '#eab308' },
  { id: 'orange', symbol: 'orange', labelTamil: 'ஆரஞ்சு', labelEnglish: 'Orange', category: 'fruit', colorNameTamil: 'ஆரஞ்சு', colorNameEnglish: 'Orange', colorHex: '#f97316' },
  { id: 'cow', symbol: 'cow', labelTamil: 'பசு', labelEnglish: 'Cow', category: 'animal', colorNameTamil: 'வெள்ளை', colorNameEnglish: 'White', colorHex: '#f8fafc' },
  { id: 'dog', symbol: 'dog', labelTamil: 'நாய்', labelEnglish: 'Dog', category: 'animal', colorNameTamil: 'பழுப்பு', colorNameEnglish: 'Brown', colorHex: '#78350f' },
  { id: 'peacock', symbol: 'peacock', labelTamil: 'மயில்', labelEnglish: 'Peacock', category: 'animal', colorNameTamil: 'நீலம்', colorNameEnglish: 'Blue', colorHex: '#3b82f6' },
  { id: 'tree', symbol: 'tree', labelTamil: 'மரம்', labelEnglish: 'Tree', category: 'place', colorNameTamil: 'பச்சை', colorNameEnglish: 'Green', colorHex: '#22c55e' },
  { id: 'umbrella', symbol: 'umbrella', labelTamil: 'குடை', labelEnglish: 'Umbrella', category: 'object', colorNameTamil: 'ஊதா', colorNameEnglish: 'Purple', colorHex: '#a855f7' },
  { id: 'sun', symbol: 'sun', labelTamil: 'சூரியன்', labelEnglish: 'Sun', category: 'place', colorNameTamil: 'மஞ்சள்', colorNameEnglish: 'Yellow', colorHex: '#eab308' },
];

const GAME_TYPES: QuickGameType[] = [
  'one_tap_match',
  'spot_odd',
  'basket_drag',
  'swipe_wrong',
  'connect_match',
  'tap_color',
];

export const QuickLevelGame: React.FC<QuickLevelGameProps> = ({
  languageTrack = 'tamil',
  categoryTitle = '',
  targetWord,
  onComplete,
  onClose,
  forcedGameType,
  captionsEnabled = true,
}) => {
  const isEn = languageTrack === 'english';

  // Select game type randomly if not forced
  const [activeGameType] = useState<QuickGameType>(() => {
    if (forcedGameType) return forcedGameType;
    const randomIndex = Math.floor(Math.random() * GAME_TYPES.length);
    return GAME_TYPES[randomIndex];
  });

  // Target object derived from targetWord or pool
  const targetItem: ObjectItem = React.useMemo(() => {
    if (targetWord) {
      const found = SAMPLE_POOL.find(
        (p) =>
          p.id === targetWord.id ||
          p.symbol === targetWord.svgSymbol ||
          p.labelEnglish.toLowerCase() === targetWord.wordTransliteration.toLowerCase()
      );
      if (found) return found;
      return {
        id: targetWord.id,
        symbol: targetWord.svgSymbol || 'mango',
        labelTamil: targetWord.wordTamil,
        labelEnglish: targetWord.wordTransliteration,
        category: 'fruit',
        colorNameTamil: 'சிகப்பு',
        colorNameEnglish: 'Red',
        colorHex: '#ef4444',
      };
    }
    return SAMPLE_POOL[0];
  }, [targetWord]);

  // Distractors from pool
  const distractorItems = React.useMemo(() => {
    return SAMPLE_POOL.filter((p) => p.id !== targetItem.id);
  }, [targetItem]);

  // Feedback state for wiggling/gentle error animations
  const [wigglingId, setWigglingId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  // Sound & Speech prompt
  const speakInstruction = (text: string) => {
    speakText(text, isEn ? 'en' : 'ta');
  };

  // Helper for non-punitive gentle error
  const triggerGentleError = (id: string) => {
    setWigglingId(id);
    playSoundFx('wrong');
    setTimeout(() => {
      setWigglingId(null);
    }, 600);
  };

  // Helper for success
  const triggerSuccess = () => {
    if (completed) return;
    setCompleted(true);
    playSoundFx('correct');

    // Report bandit/engagement feedback to backend
    try {
      fetch('/api/bandit/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId: 'child_1',
          rewardCategory: 'quick_game',
          reaction: 'happy',
          gameType: activeGameType,
        }),
      }).catch(() => {});
    } catch (e) {
      // silent catch
    }

    // Call onComplete after short joyful delay
    setTimeout(() => {
      onComplete(activeGameType);
    }, 700);
  };

  // --- GAME 1: One Tap Match ---
  const renderGame1OneTapMatch = () => {
    const distractor = distractorItems[0] || SAMPLE_POOL[1];
    // Randomize A/B placement
    const isTargetLeft = targetItem.id.charCodeAt(0) % 2 === 0;
    const optionA = isTargetLeft ? targetItem : distractor;
    const optionB = isTargetLeft ? distractor : targetItem;

    const instructionText = isEn
      ? `Tap the matching picture for "${targetItem.labelEnglish}"!`
      : `"${targetItem.labelTamil}" வார்த்தைக்குப் பொருந்தும் படத்தைத் தொடு!`;

    return (
      <div className="flex flex-col items-center gap-6 w-full">
        {/* Target Picture Box */}
        <div className="flex flex-col items-center bg-slate-800/90 border-4 border-amber-400 p-4 rounded-3xl shadow-xl w-full max-w-xs">
          <div className="text-xs font-black uppercase text-amber-300 tracking-wider mb-1">
            {isEn ? 'Target Picture' : 'இலக்கு படம்'}
          </div>
          <div className="p-3 bg-slate-900 rounded-2xl border-2 border-amber-400/60 shadow-inner">
            <WordSymbolSvg symbol={targetItem.symbol} size={90} />
          </div>
          <div className="text-2xl font-black text-amber-300 mt-2">
            {isEn ? targetItem.labelEnglish : targetItem.labelTamil}
          </div>
        </div>

        {/* 2 Choices */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-md">
          {[optionA, optionB].map((opt) => {
            const isCorrect = opt.id === targetItem.id;
            const isWiggling = wigglingId === opt.id;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  if (isCorrect) {
                    triggerSuccess();
                  } else {
                    triggerGentleError(opt.id);
                  }
                }}
                className={`p-5 rounded-3xl border-4 transition-all duration-200 flex flex-col items-center gap-3 shadow-2xl cursor-pointer ${
                  isWiggling ? 'animate-bounce border-amber-500 bg-amber-950/60' : 'border-slate-700 bg-slate-800 hover:border-amber-400 hover:scale-105 active:scale-95'
                }`}
              >
                <div className="p-3 bg-slate-900 rounded-2xl border-2 border-slate-700">
                  <WordSymbolSvg symbol={opt.symbol} size={85} />
                </div>
                <span className="text-xl font-black text-white">
                  {isEn ? opt.labelEnglish : opt.labelTamil}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // --- GAME 2: Spot the Odd One ---
  const renderGame2SpotOdd = () => {
    const distractor = distractorItems[0] || SAMPLE_POOL[1];
    // Row of 4 items: 3 targetItem, 1 distractor
    const items = [
      { id: 'm1', item: targetItem, isOdd: false },
      { id: 'm2', item: targetItem, isOdd: false },
      { id: 'm3', item: distractor, isOdd: true },
      { id: 'm4', item: targetItem, isOdd: false },
    ];

    const instructionText = isEn
      ? 'Spot the odd one out and tap it!'
      : 'வேற்றது எது? அதைத் தொட்டு கண்டுபிடி!';

    return (
      <div className="flex flex-col items-center gap-6 w-full">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-xl">
          {items.map((slot) => {
            const isWiggling = wigglingId === slot.id;

            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => {
                  if (slot.isOdd) {
                    triggerSuccess();
                  } else {
                    triggerGentleError(slot.id);
                  }
                }}
                className={`p-4 rounded-3xl border-4 transition-all duration-200 flex flex-col items-center gap-2 shadow-xl cursor-pointer ${
                  isWiggling
                    ? 'animate-bounce border-amber-500 bg-amber-950/60'
                    : 'border-slate-700 bg-slate-800 hover:border-amber-400 hover:scale-105 active:scale-95'
                }`}
              >
                <div className="p-2 bg-slate-900 rounded-2xl border border-slate-700">
                  <WordSymbolSvg symbol={slot.item.symbol} size={70} />
                </div>
                <span className="text-sm font-black text-slate-200">
                  {isEn ? slot.item.labelEnglish : slot.item.labelTamil}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // --- GAME 3: Drag to the Right Basket ---
  const [selectedItemForBasket, setSelectedItemForBasket] = useState<boolean>(false);

  const renderGame3BasketDrag = () => {
    // 2 baskets: Fruit Basket vs Animal/Object Basket
    const isFruit = targetItem.category === 'fruit';

    const basket1 = {
      id: 'basket_fruit',
      titleTamil: 'பழங்கள் கூடை',
      titleEnglish: 'Fruits Basket',
      color: 'bg-amber-900/80 border-amber-400 text-amber-200',
      icon: '🍎',
      isCorrect: isFruit,
    };

    const basket2 = {
      id: 'basket_other',
      titleTamil: 'விலங்குகள் / பொருட்கள்',
      titleEnglish: 'Animals / Objects',
      color: 'bg-emerald-900/80 border-emerald-400 text-emerald-200',
      icon: '🐄',
      isCorrect: !isFruit,
    };

    const handleBasketClick = (basket: typeof basket1) => {
      if (basket.isCorrect) {
        triggerSuccess();
      } else {
        triggerGentleError(basket.id);
      }
    };

    return (
      <div className="flex flex-col items-center gap-6 w-full">
        {/* Object to drag/tap */}
        <div
          onClick={() => setSelectedItemForBasket(!selectedItemForBasket)}
          draggable
          onDragStart={(e) => e.dataTransfer.setData('text/plain', targetItem.id)}
          className={`p-4 bg-slate-800 border-4 border-amber-400 rounded-3xl shadow-2xl cursor-grab active:cursor-grabbing flex flex-col items-center gap-2 transform transition-transform ${
            selectedItemForBasket ? 'ring-4 ring-amber-400 scale-105' : 'hover:scale-105'
          }`}
        >
          <div className="p-3 bg-slate-900 rounded-2xl border border-slate-700">
            <WordSymbolSvg symbol={targetItem.symbol} size={85} />
          </div>
          <span className="text-xl font-black text-amber-300">
            {isEn ? targetItem.labelEnglish : targetItem.labelTamil}
          </span>
          <span className="text-xs font-bold text-slate-300">
            {isEn ? 'Tap or Drag me into the right basket!' : 'கூடைக்குள் தள்ளவும் / தொடுங்கள்!'}
          </span>
        </div>

        {/* 2 Baskets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mt-2">
          {[basket1, basket2].map((b) => {
            const isWiggling = wigglingId === b.id;

            return (
              <div
                key={b.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleBasketClick(b);
                }}
                onClick={() => handleBasketClick(b)}
                className={`p-5 rounded-3xl border-4 transition-all duration-200 flex flex-col items-center gap-2 shadow-2xl cursor-pointer ${
                  b.color
                } ${isWiggling ? 'animate-bounce border-amber-500' : 'hover:scale-105 active:scale-95'}`}
              >
                <span className="text-4xl">{b.icon}</span>
                <span className="text-xl font-black">{isEn ? b.titleEnglish : b.titleTamil}</span>
                <span className="text-xs font-semibold opacity-90">
                  {isEn ? 'Tap / Drop Here' : 'இங்கே இடவும்'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // --- GAME 4: Swipe Away the Wrong One ---
  const [swipedItems, setSwipedItems] = useState<{ [id: string]: boolean }>({});

  const renderGame4SwipeWrong = () => {
    // 3 items: 2 belonging to target category, 1 odd item
    const oddItem = distractorItems.find((d) => d.category !== targetItem.category) || distractorItems[0];
    const secondSameItem = SAMPLE_POOL.find(
      (p) => p.category === targetItem.category && p.id !== targetItem.id
    ) || {
      id: 'dup_same',
      symbol: targetItem.symbol,
      labelTamil: targetItem.labelTamil,
      labelEnglish: targetItem.labelEnglish,
      category: targetItem.category,
    };

    const rowItems = [
      { id: 'row_1', item: targetItem, isWrong: false },
      { id: 'row_2', item: oddItem, isWrong: true },
      { id: 'row_3', item: secondSameItem, isWrong: false },
    ];

    const handleSwipeOff = (id: string, isWrong: boolean) => {
      if (isWrong) {
        setSwipedItems((prev) => ({ ...prev, [id]: true }));
        triggerSuccess();
      } else {
        triggerGentleError(id);
      }
    };

    return (
      <div className="flex flex-col items-center gap-6 w-full">
        <p className="text-sm font-extrabold text-amber-200 text-center">
          {isEn
            ? 'Swipe or tap the odd item OFF the screen!'
            : 'சேராத பொருளை வெளியே தள்ளுங்கள் (Swipe away)!'}
        </p>

        <div className="grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-lg">
          {rowItems.map((slot) => {
            const isSwiped = swipedItems[slot.id];
            const isWiggling = wigglingId === slot.id;

            if (isSwiped) {
              return (
                <div
                  key={slot.id}
                  className="p-4 rounded-3xl border-4 border-dashed border-emerald-500/50 bg-emerald-950/30 flex items-center justify-center text-emerald-400 font-black text-sm animate-pulse"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </div>
              );
            }

            return (
              <div
                key={slot.id}
                onClick={() => handleSwipeOff(slot.id, slot.isWrong)}
                className={`p-4 rounded-3xl border-4 transition-all duration-300 flex flex-col items-center gap-2 shadow-xl cursor-pointer ${
                  isWiggling
                    ? 'animate-bounce border-amber-500 bg-amber-950/60'
                    : 'border-slate-700 bg-slate-800 hover:border-amber-400 hover:scale-105 active:scale-95'
                }`}
              >
                <div className="p-2 bg-slate-900 rounded-2xl border border-slate-700">
                  <WordSymbolSvg symbol={slot.item.symbol} size={65} />
                </div>
                <span className="text-xs sm:text-sm font-black text-slate-100 text-center">
                  {isEn ? slot.item.labelEnglish : slot.item.labelTamil}
                </span>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  {isEn ? 'Swipe Off ↗' : 'வெளியே தள்ளு ↗'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // --- GAME 5: Connect the Match ---
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);

  const renderGame5ConnectMatch = () => {
    // 2x2 layout
    const distractor = distractorItems[0] || SAMPLE_POOL[1];

    const leftCol = [
      { id: 'left_target', item: targetItem },
      { id: 'left_distractor', item: distractor },
    ];

    const rightCol = [
      { id: 'right_distractor', item: distractor },
      { id: 'right_target', item: targetItem },
    ];

    const handleLeftClick = (id: string) => {
      setSelectedLeftId(id);
      playSoundFx('click');
    };

    const handleRightClick = (rightId: string) => {
      if (!selectedLeftId) {
        triggerGentleError(rightId);
        return;
      }

      const isMatchingPair =
        (selectedLeftId === 'left_target' && rightId === 'right_target') ||
        (selectedLeftId === 'left_distractor' && rightId === 'right_distractor');

      if (isMatchingPair) {
        triggerSuccess();
      } else {
        triggerGentleError(rightId);
        setSelectedLeftId(null);
      }
    };

    return (
      <div className="flex flex-col items-center gap-6 w-full">
        <p className="text-sm font-extrabold text-amber-200 text-center">
          {isEn
            ? 'Tap an item on the left, then tap its matching pair on the right!'
            : 'இடப்பக்கப் பொருளைத் தொட்டு, வலப்பக்க இணையோடு இணைக்கவும்!'}
        </p>

        <div className="grid grid-cols-2 gap-8 w-full max-w-md relative">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            {leftCol.map((slot) => {
              const isSelected = selectedLeftId === slot.id;

              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleLeftClick(slot.id)}
                  className={`p-4 rounded-3xl border-4 transition-all duration-200 flex items-center justify-between shadow-xl cursor-pointer ${
                    isSelected
                      ? 'border-amber-400 bg-amber-950/80 ring-4 ring-amber-400 scale-105'
                      : 'border-slate-700 bg-slate-800 hover:border-amber-400 hover:scale-105'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <WordSymbolSvg symbol={slot.item.symbol} size={50} />
                    <span className="text-sm font-black text-white">
                      {isEn ? slot.item.labelEnglish : slot.item.labelTamil}
                    </span>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-slate-950 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            {rightCol.map((slot) => {
              const isWiggling = wigglingId === slot.id;

              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleRightClick(slot.id)}
                  className={`p-4 rounded-3xl border-4 transition-all duration-200 flex items-center justify-between shadow-xl cursor-pointer ${
                    isWiggling
                      ? 'animate-bounce border-amber-500 bg-amber-950/60'
                      : 'border-slate-700 bg-slate-800 hover:border-amber-400 hover:scale-105'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-slate-950 shrink-0" />
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-white">
                      {isEn ? slot.item.labelEnglish : slot.item.labelTamil}
                    </span>
                    <WordSymbolSvg symbol={slot.item.symbol} size={50} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // --- GAME 6: Tap the Matching Color ---
  const renderGame6TapColor = () => {
    const swatches = [
      { id: 'red', nameTamil: 'சிகப்பு', nameEnglish: 'Red', hex: '#ef4444', icon: '🔴', isMatch: targetItem.colorNameEnglish === 'Red' || targetItem.colorNameTamil === 'சிகப்பு' },
      { id: 'yellow', nameTamil: 'மஞ்சள்', nameEnglish: 'Yellow', hex: '#f59e0b', icon: '🟡', isMatch: targetItem.colorNameEnglish === 'Yellow' || targetItem.colorNameTamil === 'மஞ்சள்' },
      { id: 'green', nameTamil: 'பச்சை', nameEnglish: 'Green', hex: '#22c55e', icon: '🟢', isMatch: targetItem.colorNameEnglish === 'Green' || targetItem.colorNameTamil === 'பச்சை' },
    ];

    // If targetItem color isn't red/yellow/green, make swatch 1 matching
    if (!swatches.some((s) => s.isMatch)) {
      swatches[0] = {
        id: 'target_color',
        nameTamil: targetItem.colorNameTamil || 'வண்ணம்',
        nameEnglish: targetItem.colorNameEnglish || 'Color',
        hex: targetItem.colorHex || '#ef4444',
        icon: '🎨',
        isMatch: true,
      };
    }

    return (
      <div className="flex flex-col items-center gap-6 w-full">
        {/* Shape at top */}
        <div className="flex flex-col items-center bg-slate-800 border-4 border-amber-400 p-4 rounded-3xl shadow-xl w-full max-w-xs">
          <div className="p-3 bg-slate-900 rounded-2xl border border-slate-700">
            <WordSymbolSvg symbol={targetItem.symbol} size={85} />
          </div>
          <span className="text-2xl font-black text-amber-300 mt-2">
            {isEn ? targetItem.labelEnglish : targetItem.labelTamil}
          </span>
          <span className="text-xs font-extrabold text-slate-300">
            {isEn
              ? `Color: ${targetItem.colorNameEnglish || 'Red'}`
              : `வண்ணம்: ${targetItem.colorNameTamil || 'சிகப்பு'}`}
          </span>
        </div>

        {/* Color Swatches */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md">
          {swatches.map((s) => {
            const isWiggling = wigglingId === s.id;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.isMatch) {
                    triggerSuccess();
                  } else {
                    triggerGentleError(s.id);
                  }
                }}
                className={`p-4 rounded-3xl border-4 transition-all duration-200 flex flex-col items-center gap-2 shadow-2xl cursor-pointer ${
                  isWiggling ? 'animate-bounce border-amber-500' : 'border-slate-700 hover:border-amber-400 hover:scale-105 active:scale-95'
                }`}
                style={{ backgroundColor: `${s.hex}22` }}
              >
                <div
                  className="w-12 h-12 rounded-2xl border-2 border-white shadow-md flex items-center justify-center text-xl"
                  style={{ backgroundColor: s.hex }}
                >
                  {s.icon}
                </div>
                <span className="text-sm sm:text-base font-black text-white">
                  {isEn ? s.nameEnglish : s.nameTamil}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // Titles per game type
  const getGameTitle = () => {
    switch (activeGameType) {
      case 'one_tap_match':
        return isEn ? 'Game 1 — One Tap Match' : 'விளையாட்டு 1 — ஒரு தொடு பொருத்தம்';
      case 'spot_odd':
        return isEn ? 'Game 2 — Spot the Odd One' : 'விளையாட்டு 2 — வேற்றதை கண்டுபிடி';
      case 'basket_drag':
        return isEn ? 'Game 3 — Drag to the Right Basket' : 'விளையாட்டு 3 — சரியான கூடையில் தள்ளு';
      case 'swipe_wrong':
        return isEn ? 'Game 4 — Swipe Away the Wrong One' : 'விளையாட்டு 4 — சேராததை வெளியே தள்ளு';
      case 'connect_match':
        return isEn ? 'Game 5 — Connect the Match' : 'விளையாட்டு 5 — கோடு வரைந்து இணை';
      case 'tap_color':
        return isEn ? 'Game 6 — Tap the Matching Color' : 'விளையாட்டு 6 — சரியான வண்ணத்தைத் தொடு';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fade-in">
      <div className="w-full max-w-2xl bg-gradient-to-b from-slate-900 to-slate-950 border-4 border-amber-400 rounded-3xl p-5 sm:p-7 flex flex-col items-center gap-6 shadow-2xl text-white relative overflow-hidden">
        {/* Background ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/15 via-transparent to-transparent pointer-events-none" />

        {/* Top Header Bar */}
        <div className="w-full flex items-center justify-between border-b border-slate-800 pb-3 relative z-10">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-400 text-slate-950 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-1 shadow-md">
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>{isEn ? 'Level Bonus Game' : 'நிலை நிறைவு சவால்'}</span>
            </span>
            <span className="text-xs font-bold text-amber-300 hidden sm:inline">
              ({getGameTitle()})
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              speakInstruction(
                isEn
                  ? 'Complete this quick game to claim your level reward!'
                  : 'நிலையை நிறைவு செய்ய இந்த விரைவு விளையாட்டை விளையாடுங்கள்!'
              )
            }
            className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-xl border border-slate-600 flex items-center gap-1 text-xs font-bold cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-amber-400" />
            <span>{isEn ? 'Hear Goal' : 'ஒலி வழிகாட்டி'}</span>
          </button>
        </div>

        {/* Kutty Mascot Mascot Cue */}
        <div className="relative z-10 flex items-center gap-4 bg-slate-800/80 border-2 border-amber-400/60 p-3 rounded-2xl w-full">
          <KuttyMascot
            pose="happy"
            size={70}
            speechTextTamil={isEn ? 'Quick Level Game! You got this!' : 'நிலையை முடித்தாய்! இந்த விரைவு விளையாட்டை விளையாடு!'}
            autoSpeak={false}
            captionsEnabled={captionsEnabled}
          />
          <div className="flex-1 text-left">
            <h2 className="text-xl sm:text-2xl font-black text-amber-300 leading-tight">
              {getGameTitle()}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5">
              {isEn
                ? 'Quick 1-action game before claiming your level mastery reward!'
                : 'உங்கள் நிலை வெற்றிக்கான விரைவு விளையாட்டு!'}
            </p>
          </div>
        </div>

        {/* Active Game Area */}
        <div className="w-full relative z-10 py-2">
          {activeGameType === 'one_tap_match' && renderGame1OneTapMatch()}
          {activeGameType === 'spot_odd' && renderGame2SpotOdd()}
          {activeGameType === 'basket_drag' && renderGame3BasketDrag()}
          {activeGameType === 'swipe_wrong' && renderGame4SwipeWrong()}
          {activeGameType === 'connect_match' && renderGame5ConnectMatch()}
          {activeGameType === 'tap_color' && renderGame6TapColor()}
        </div>

        {/* Skip/Close optional button */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="relative z-10 text-xs font-bold text-slate-400 hover:text-slate-200 underline mt-1 cursor-pointer"
          >
            {isEn ? 'Skip to Reward' : 'நேரடியாக பரிசுக்குச் செல் (Skip)'}
          </button>
        )}
      </div>
    </div>
  );
};
