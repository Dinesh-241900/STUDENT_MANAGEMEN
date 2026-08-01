import React, { useState } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Sparkles } from 'lucide-react';

interface MemoryTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const MemoryTask: React.FC<MemoryTaskProps> = ({
  instructionTamil,
  data,
  targetWordTamil,
  symbol,
  languageTrack = 'tamil',
  onSuccess,
  onUserTap,
  bigVisualMode = false,
}) => {
  const isEn = languageTrack === 'english';
  const [startTime] = useState<number>(Date.now());

  const secLabel = isEn ? 'Flower' : 'பூ';

  // 4 Cards (2 Pairs: target word + secondary word e.g. flower)
  const initialCards = [
    { id: '1', symbol: symbol, label: targetWordTamil, isFlipped: false, isMatched: false },
    { id: '2', symbol: 'flower', label: secLabel, isFlipped: false, isMatched: false },
    { id: '3', symbol: symbol, label: targetWordTamil, isFlipped: false, isMatched: false },
    { id: '4', symbol: 'flower', label: secLabel, isFlipped: false, isMatched: false },
  ];

  const [cards, setCards] = useState(initialCards);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  const handleCardClick = (index: number) => {
    if (cards[index].isFlipped || cards[index].isMatched || flippedIndices.length === 2) return;
    if (onUserTap) onUserTap();

    playSoundFx('click');
    triggerVibration(50);

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const idx1 = newFlipped[0];
      const idx2 = newFlipped[1];

      if (newCards[idx1].symbol === newCards[idx2].symbol) {
        // Match!
        setTimeout(() => {
          newCards[idx1].isMatched = true;
          newCards[idx2].isMatched = true;
          setCards([...newCards]);
          setFlippedIndices([]);
          playSoundFx('correct');
          triggerVibration([100, 50, 100]);

          // Check if all matched
          if (newCards.every(c => c.isMatched)) {
            const elapsed = Date.now() - startTime;
            setTimeout(() => onSuccess(elapsed), 1000);
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          newCards[idx1].isFlipped = false;
          newCards[idx2].isFlipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
          playSoundFx('wrong');
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Banner */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Sparkles className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">{instructionTamil}</span>
      </div>

      {/* Cards Grid */}
      <div className="w-full max-w-lg grid grid-cols-2 gap-4">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={() => handleCardClick(idx)}
            className={`h-40 rounded-3xl border-4 transition-all cursor-pointer flex flex-col items-center justify-center transform hover:scale-105 active:scale-95 shadow-xl ${
              card.isMatched
                ? 'border-emerald-500 bg-emerald-100 dark:bg-emerald-900/90'
                : card.isFlipped
                ? 'border-amber-400 bg-white dark:bg-slate-800'
                : 'border-slate-700 bg-slate-900 hover:border-amber-400'
            }`}
          >
            {card.isFlipped || card.isMatched ? (
              <div className="flex flex-col items-center w-full px-2">
                <WordSymbolSvg symbol={card.symbol} size={80} />
                <span className="mt-2 text-xs font-black bg-slate-950 text-amber-300 px-3 py-1 rounded-xl border border-amber-400/50">
                  {card.label}
                </span>
              </div>
            ) : (
              <div className="text-2xl font-black text-amber-300 bg-slate-950 px-4 py-2 rounded-2xl border-2 border-amber-400">
                {isEn ? 'Kutty ?' : 'குட்டி ?'}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
