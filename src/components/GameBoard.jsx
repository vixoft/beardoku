import React from 'react';
import { CELL_STATE, REGION_COLORS } from '../logic/solver';
import { BearIcon, PawMarkIcon, QuestionMarkIcon } from './BearAvatars';

export function GameBoard({
  grid,
  size,
  regions,
  conflicts,
  hintCell,
  currentSkin,
  onCellClick,
  clues = [],
}) {
  const isClue = (r, c) => clues.some(clue => clue.r === r && clue.c === c);

  return (
    <div className="relative mx-auto w-full max-w-[540px] p-3 sm:p-5 rounded-3xl bg-white dark:bg-slate-800/80 shadow-2xl ring-1 ring-stone-200 dark:ring-slate-700/60 backdrop-blur-md transition-all">
      <div
        className="grid w-full gap-1.5 sm:gap-2.5 mx-auto aspect-square select-none"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        }}
      >
        {grid.map((row, r) =>
          row.map((cellState, c) => {
            const regionId = regions[r][c];
            const regionColor = REGION_COLORS[regionId % REGION_COLORS.length];
            const isConflicting = conflicts.has(`${r},${c}`);
            const isHint = hintCell && hintCell.r === r && hintCell.c === c;
            const lockedClue = isClue(r, c);

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => !lockedClue && onCellClick(r, c)}
                disabled={lockedClue}
                className={`relative aspect-square min-h-0 overflow-hidden rounded-2xl border-2 border-white/60 dark:border-slate-900/40 shadow-sm transition-all duration-200 ${
                  lockedClue ? 'cursor-not-allowed opacity-90' : 'hover:scale-[1.03] active:scale-95 cursor-pointer'
                } ${
                  isConflicting
                    ? 'ring-4 ring-red-500/80 animate-bounce'
                    : isHint
                    ? 'ring-4 ring-amber-400 animate-pulse shadow-lg'
                    : ''
                }`}
                style={{
                  backgroundColor: regionColor,
                }}
              >
                {/* Glossy inner overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 pointer-events-none" />

                {/* Locked Clue Indicator */}
                {lockedClue && (
                  <div className="absolute top-1 left-1 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-stone-900/40 text-[9px] font-black text-white">
                    🔒
                  </div>
                )}

                {/* Cell Contents */}
                {cellState === CELL_STATE.BEAR && (
                  <div className="absolute inset-[8%] flex items-center justify-center rounded-xl bg-white/30 dark:bg-black/20 backdrop-blur-[2px] shadow-inner ring-2 ring-white/70 animate-in zoom-in-75 duration-200">
                    <BearIcon skinId={currentSkin} className="h-full w-full object-contain drop-shadow-md" />
                  </div>
                )}

                {cellState === CELL_STATE.PAW && (
                  <div className="absolute inset-0 flex items-center justify-center animate-in fade-in duration-150">
                    <PawMarkIcon className="h-2/3 w-2/3 object-contain drop-shadow-sm opacity-80" />
                  </div>
                )}

                {cellState === CELL_STATE.QUESTION && (
                  <div className="absolute inset-0 flex items-center justify-center animate-in zoom-in-50 duration-150">
                    <QuestionMarkIcon className="text-xl sm:text-2xl" />
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
