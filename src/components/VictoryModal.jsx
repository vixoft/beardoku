import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Star, Trophy, Clock, ArrowRight, RefreshCw } from 'lucide-react';
import { BearIcon } from './BearAvatars';
import { sounds } from '../logic/audio';

export function VictoryModal({
  isOpen,
  levelData,
  timerSeconds,
  currentSkin,
  onNextLevel,
  onReplay,
}) {
  useEffect(() => {
    if (isOpen) {
      sounds.playWin();
      // Fire confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}分 ${secs}秒`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-black/10 dark:ring-white/10 text-stone-800 dark:text-stone-100 text-center animate-in zoom-in-95 duration-200">
        {/* Crown / Bear Badge */}
        <div className="relative mx-auto -mt-12 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-amber-400 to-amber-500 p-3 shadow-xl ring-4 ring-white dark:ring-slate-900">
          <BearIcon skinId={currentSkin} className="h-14 w-14 drop-shadow-md animate-bounce" />
        </div>

        <h2 className="mt-4 text-2xl font-black text-amber-950 dark:text-amber-100">
          🎉 恭喜通关！
        </h2>
        <p className="text-xs font-bold text-stone-400 mt-0.5">{levelData.name}</p>

        {/* 3 Stars Rating */}
        <div className="my-4 flex items-center justify-center gap-2">
          <Star className="h-8 w-8 text-amber-400 fill-amber-400 drop-shadow-sm" />
          <Star className="h-10 w-10 text-amber-400 fill-amber-400 drop-shadow-md -translate-y-1" />
          <Star className="h-8 w-8 text-amber-400 fill-amber-400 drop-shadow-sm" />
        </div>

        {/* Stats */}
        <div className="rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 p-4 border border-amber-200/50 dark:border-amber-900/40">
          <div className="flex items-center justify-around">
            <div className="flex flex-col items-center">
              <span className="flex items-center gap-1 text-xs font-bold text-stone-500 dark:text-stone-400">
                <Clock className="h-3.5 w-3.5 text-amber-600" /> 用时
              </span>
              <span className="text-base font-black text-amber-950 dark:text-amber-100 mt-1">
                {formatTime(timerSeconds)}
              </span>
            </div>

            <div className="h-8 w-px bg-amber-200 dark:bg-amber-800" />

            <div className="flex flex-col items-center">
              <span className="flex items-center gap-1 text-xs font-bold text-stone-500 dark:text-stone-400">
                <Trophy className="h-3.5 w-3.5 text-amber-600" /> 评级
              </span>
              <span className="text-base font-black text-amber-950 dark:text-amber-100 mt-1">
                完美 3 🌟
              </span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-2.5">
          <button
            onClick={() => {
              sounds.playTap();
              onNextLevel();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 py-3.5 text-sm font-black text-white shadow-lg hover:brightness-105 active:scale-95 transition"
          >
            <span>下一关</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => {
              sounds.playTap();
              onReplay();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-100 dark:bg-slate-800 py-3 text-sm font-black text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-slate-700 active:scale-95 transition"
          >
            <RefreshCw className="h-4 w-4" />
            <span>再玩一次</span>
          </button>
        </div>
      </div>
    </div>
  );
}
