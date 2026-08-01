import React, { useState } from 'react';
import { WordSymbolSvg } from '../../utils/svgIllustrations';
import { speakText, playSoundFx, triggerVibration } from '../../utils/speechSynth';
import { Sparkles } from 'lucide-react';

interface PuzzleTaskProps {
  instructionTamil: string;
  data: any;
  targetWordTamil: string;
  symbol: string;
  languageTrack?: 'tamil' | 'english';
  onSuccess: (responseTimeMs: number) => void;
  onUserTap?: () => void;
  bigVisualMode?: boolean;
}

export const PuzzleTask: React.FC<PuzzleTaskProps> = ({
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
  const [placedPieces, setPlacedPieces] = useState<number[]>([]);

  // 4 Quadrants
  const pieces = [0, 1, 2, 3];

  const handlePlacePiece = (pieceIdx: number) => {
    if (placedPieces.includes(pieceIdx)) return;
    if (onUserTap) onUserTap();

    const newPlaced = [...placedPieces, pieceIdx];
    setPlacedPieces(newPlaced);
    playSoundFx('click');
    triggerVibration(70);

    if (newPlaced.length === pieces.length) {
      speakText(targetWordTamil, isEn ? 'en' : 'ta');
      triggerVibration([100, 50, 100]);
      const elapsed = Date.now() - startTime;
      onSuccess(elapsed);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-5">
      {/* Instruction */}
      <div className="w-full bg-amber-300 border-4 border-amber-600 text-slate-950 p-4 rounded-2xl text-center font-black text-lg sm:text-2xl flex items-center justify-center gap-2 shadow-xl">
        <Sparkles className="w-7 h-7 text-amber-950 animate-bounce shrink-0" />
        <span className="leading-snug">{instructionTamil}</span>
      </div>

      <div className="w-full max-w-md bg-slate-800/90 border-4 border-slate-700 rounded-3xl p-6 flex flex-col items-center gap-6 shadow-2xl">
        {/* Puzzle Board Container */}
        <div className="relative w-64 h-64 bg-slate-900 rounded-2xl border-4 border-dashed border-indigo-400/60 p-2 grid grid-cols-2 gap-2 shadow-inner overflow-hidden">
          {pieces.map((idx) => {
            const isPlaced = placedPieces.includes(idx);

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handlePlacePiece(idx)}
                className={`relative rounded-xl flex items-center justify-center transition-all cursor-pointer transform hover:scale-105 ${
                  isPlaced
                    ? 'bg-indigo-900/80 border-2 border-teal-400 shadow-md'
                    : 'bg-slate-800/80 border-2 border-dashed border-slate-600 hover:border-amber-400'
                }`}
              >
                {isPlaced ? (
                  <div className="p-2 opacity-95">
                    <WordSymbolSvg symbol={symbol} size={60} />
                  </div>
                ) : (
                  <span className="text-xs font-extrabold text-indigo-300">
                    {isEn ? `Piece ${idx + 1}` : `துண்டு ${idx + 1}`}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Piece Selection Tray */}
        <div className="flex items-center gap-3">
          {pieces.map((idx) => {
            const isPlaced = placedPieces.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handlePlacePiece(idx)}
                disabled={isPlaced}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isPlaced
                    ? 'bg-slate-700 text-slate-500 opacity-40 cursor-not-allowed'
                    : 'bg-indigo-500 text-white hover:bg-indigo-400 cursor-pointer shadow-md'
                }`}
              >
                {isPlaced ? (isEn ? 'Placed' : 'பொருத்தியது') : isEn ? `Piece ${idx + 1}` : `துண்டு ${idx + 1}`}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
