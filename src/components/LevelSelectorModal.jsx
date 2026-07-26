import React, { useState } from 'react';
import { X, Star, Dices, Trophy, CheckCircle } from 'lucide-react';
import { PRESET_LEVELS } from '../logic/levels';
import { sounds } from '../logic/audio';

export function LevelSelectorModal({
  isOpen,
  onClose,
  currentLevelId,
  onSelectLevel,
  completedLevels = {},
}) {
  const [activeTab, setActiveTab] = useState('all');

  if (!isOpen) return null;

  const tabs = [
    { id: 'all', label: '全部关卡' },
    { id: '简单', label: '简单 (5x5)' },
    { id: '普通', label: '普通 (6x6)' },
    { id: '困难', label: '困难 (7x7)' },
    { id: '大师', label: '大师 (8x8)' },
  ];

  const filteredLevels =
    activeTab === 'all'
      ? PRESET_LEVELS
      : PRESET_LEVELS.filter(l => l.difficulty === activeTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl max-h-[85vh] flex flex-col rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-black/10 dark:ring-white/10 text-stone-800 dark:text-stone-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 dark:bg-slate-800 text-stone-500 hover:bg-stone-200 dark:hover:bg-slate-700 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 pb-3 border-b border-stone-100 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white font-black">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-amber-950 dark:text-amber-100">选择关卡</h2>
            <p className="text-xs font-bold text-stone-400">共 {PRESET_LEVELS.length} 个精彩关卡及无限模式</p>
          </div>
        </div>

        {/* Endless Random Level Button */}
        <div className="my-3">
          <button
            onClick={() => {
              sounds.playTap();
              onSelectLevel('random');
              onClose();
            }}
            className="flex w-full items-center justify-between rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 p-3.5 text-white shadow-lg hover:brightness-105 active:scale-98 transition"
          >
            <div className="flex items-center gap-3">
              <Dices className="h-6 w-6 animate-spin-slow" />
              <div className="text-left">
                <div className="font-black text-sm">🎲 无限随机关卡模式</div>
                <div className="text-xs text-amber-100">每次自动为您生成全新的独一无二谜题</div>
              </div>
            </div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-black">开始挑战</span>
          </button>
        </div>

        {/* Difficulty Tabs */}
        <div className="flex gap-1 overflow-x-auto py-2 border-b border-stone-100 dark:border-slate-800 no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playTap();
                setActiveTab(tab.id);
              }}
              className={`whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition ${
                activeTab === tab.id
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800'
                  : 'text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Level Grid */}
        <div className="flex-1 overflow-y-auto py-4">
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
            {filteredLevels.map(level => {
              const isCurrent = Number(currentLevelId) === level.id;
              const isCompleted = !!completedLevels[level.id];

              return (
                <button
                  key={level.id}
                  onClick={() => {
                    sounds.playTap();
                    onSelectLevel(level.id);
                    onClose();
                  }}
                  className={`relative flex flex-col items-center justify-center rounded-2xl p-3 aspect-square transition-all ${
                    isCurrent
                      ? 'bg-amber-500 text-white shadow-lg ring-4 ring-amber-300 dark:ring-amber-700 scale-105'
                      : isCompleted
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 hover:scale-105'
                      : 'bg-stone-50 dark:bg-slate-800 text-stone-800 dark:text-stone-200 border border-stone-200 dark:border-slate-700 hover:bg-stone-100 dark:hover:bg-slate-700 hover:scale-105'
                  }`}
                >
                  {isCompleted && (
                    <CheckCircle className="absolute top-1.5 right-1.5 h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  )}

                  <span className="text-base font-black leading-none">{level.id}</span>
                  <span className="text-[10px] font-extrabold mt-1 opacity-70">
                    {level.size}x{level.size}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
