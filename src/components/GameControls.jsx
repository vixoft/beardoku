import React from 'react';
import { Lightbulb, RotateCcw, RefreshCw, CheckCircle2, Eraser, Clock, HelpCircle } from 'lucide-react';
import { BearIcon, PawMarkIcon, QuestionMarkIcon } from './BearAvatars';
import { CELL_STATE } from '../logic/solver';
import { sounds } from '../logic/audio';

export function GameControls({
  activeTool,
  onChangeTool,
  autoCross,
  onToggleAutoCross,
  onHint,
  onUndo,
  onRestart,
  bearCount,
  totalBears,
  timerSeconds,
  currentSkin,
}) {
  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="mx-auto w-full max-w-[540px] mt-4 flex flex-col gap-3">
      {/* Top Bar: Timer & Bear Count */}
      <div className="flex items-center justify-between rounded-2xl bg-white/80 dark:bg-slate-800/80 px-4 py-2.5 shadow-sm border border-stone-200 dark:border-slate-700">
        <div className="flex items-center gap-2 text-stone-700 dark:text-stone-300 font-extrabold text-sm">
          <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <span>{formatTime(timerSeconds)}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/40 p-1">
            <BearIcon skinId={currentSkin} className="h-5 w-5" />
          </div>
          <span className="text-sm font-black text-stone-800 dark:text-stone-100">
            {bearCount} <span className="text-stone-400">/ {totalBears}</span>
          </span>
        </div>

        {/* Auto-Cross Toggle */}
        <button
          onClick={() => {
            sounds.playTap();
            onToggleAutoCross();
          }}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-black transition border ${
            autoCross
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
              : 'bg-stone-100 dark:bg-slate-700 text-stone-500 dark:text-stone-400 border-stone-200 dark:border-slate-600'
          }`}
          title="放置小熊时，自动把周围8个格子标记为脚印🐾"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>自动脚印 {autoCross ? '开' : '关'}</span>
        </button>
      </div>

      {/* Main Placement Tool Bar (4 Tools) */}
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl bg-white/90 dark:bg-slate-800/90 p-1.5 shadow-md border border-stone-200 dark:border-slate-700">
        {/* Tool 1: Place Bear */}
        <button
          onClick={() => {
            sounds.playTap();
            onChangeTool(CELL_STATE.BEAR);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs sm:text-sm font-black transition ${
            activeTool === CELL_STATE.BEAR
              ? 'bg-amber-500 text-white shadow-md scale-[1.02]'
              : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-700'
          }`}
        >
          <div className="h-4.5 w-4.5 shrink-0">
            <BearIcon skinId={currentSkin} className="h-full w-full" />
          </div>
          <span>小熊</span>
        </button>

        {/* Tool 2: Place Paw */}
        <button
          onClick={() => {
            sounds.playTap();
            onChangeTool(CELL_STATE.PAW);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs sm:text-sm font-black transition ${
            activeTool === CELL_STATE.PAW
              ? 'bg-indigo-600 text-white shadow-md scale-[1.02]'
              : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-700'
          }`}
        >
          <div className="h-4.5 w-4.5 shrink-0">
            <PawMarkIcon className="h-full w-full" />
          </div>
          <span>脚印</span>
        </button>

        {/* Tool 3: Uncertain (Question Mark) */}
        <button
          onClick={() => {
            sounds.playTap();
            onChangeTool(CELL_STATE.QUESTION);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs sm:text-sm font-black transition ${
            activeTool === CELL_STATE.QUESTION
              ? 'bg-purple-600 text-white shadow-md scale-[1.02]'
              : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-700'
          }`}
          title="标记不确定（存疑位置）"
        >
          <span className="text-base leading-none">❓</span>
          <span>存疑</span>
        </button>

        {/* Tool 4: Eraser */}
        <button
          onClick={() => {
            sounds.playTap();
            onChangeTool(CELL_STATE.EMPTY);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs sm:text-sm font-black transition ${
            activeTool === CELL_STATE.EMPTY
              ? 'bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900 shadow-md scale-[1.02]'
              : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-700'
          }`}
        >
          <Eraser className="h-4 w-4" />
          <span>擦除</span>
        </button>
      </div>

      {/* Action Buttons: Hint, Undo, Restart */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => {
            sounds.playHint();
            onHint();
          }}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-3 py-2.5 text-sm font-black text-amber-950 shadow-md hover:brightness-105 active:scale-95 transition"
        >
          <Lightbulb className="h-4 w-4" />
          <span>提示</span>
        </button>

        <button
          onClick={() => {
            sounds.playTap();
            onUndo();
          }}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white dark:bg-slate-800 px-3 py-2.5 text-sm font-black text-stone-700 dark:text-stone-200 shadow-sm border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-700 active:scale-95 transition"
        >
          <RotateCcw className="h-4 w-4 text-stone-500" />
          <span>撤销</span>
        </button>

        <button
          onClick={() => {
            sounds.playTap();
            onRestart();
          }}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white dark:bg-slate-800 px-3 py-2.5 text-sm font-black text-stone-700 dark:text-stone-200 shadow-sm border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-700 active:scale-95 transition"
        >
          <RefreshCw className="h-4 w-4 text-stone-500" />
          <span>重置</span>
        </button>
      </div>
    </div>
  );
}
