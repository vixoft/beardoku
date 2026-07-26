import React, { useState } from 'react';
import { Volume2, VolumeX, HelpCircle, Grid, Palette, Sun, Moon, RefreshCw } from 'lucide-react';
import { BEAR_SKINS, BearIcon } from './BearAvatars';
import { sounds } from '../logic/audio';

export function Header({
  levelData,
  currentSkin,
  onSelectSkin,
  onOpenLevelSelector,
  onOpenRules,
  darkMode,
  onToggleDarkMode,
}) {
  const [isMuted, setIsMuted] = useState(sounds.muted);
  const [showSkinPicker, setShowSkinPicker] = useState(false);

  const handleToggleMute = () => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
    if (!muted) sounds.playTap();
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#F0D7D2] bg-white/90 backdrop-blur-md dark:bg-slate-900/90 dark:border-slate-800 transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-900/40 p-1.5 shadow-sm ring-1 ring-amber-300/50">
            <BearIcon skinId={currentSkin} className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-xl font-black text-amber-950 dark:text-amber-100 leading-none tracking-tight flex items-center gap-1.5">
              熊熊数独 <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">BearDoku</span>
            </h1>
            <p className="text-xs font-bold text-stone-500 dark:text-stone-400 mt-0.5">
              基于 Meowdoku 规则复刻
            </p>
          </div>
        </div>

        {/* Center: Current Level pill */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => {
              sounds.playTap();
              onOpenLevelSelector();
            }}
            className="flex items-center gap-2 rounded-full bg-stone-100 dark:bg-slate-800 px-4 py-2 text-sm font-extrabold text-stone-700 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-slate-700 transition shadow-sm border border-stone-200 dark:border-slate-700"
          >
            <Grid className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span>{levelData.name}</span>
            <span className="text-xs font-black text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-slate-900 px-2 py-0.5 rounded-full">
              {levelData.difficulty}
            </span>
          </button>
        </div>

        {/* Right: Quick Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Skin Picker Button */}
          <div className="relative">
            <button
              onClick={() => {
                sounds.playTap();
                setShowSkinPicker(!showSkinPicker);
              }}
              title="切换小熊皮肤"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 dark:bg-slate-800 text-amber-900 dark:text-amber-200 shadow-sm border border-amber-200 dark:border-slate-700 hover:scale-105 active:scale-95 transition"
            >
              <Palette className="h-5 w-5 text-amber-700 dark:text-amber-400" />
            </button>

            {/* Dropdown for Skin Selector */}
            {showSkinPicker && (
              <div className="absolute right-0 top-12 z-50 min-w-[200px] rounded-2xl bg-white dark:bg-slate-800 p-2 shadow-2xl ring-1 ring-black/10 dark:ring-white/10 animate-in fade-in zoom-in-95">
                <div className="px-3 py-1.5 text-xs font-black uppercase text-stone-400 dark:text-stone-500">
                  选择小熊皮肤
                </div>
                <div className="flex flex-col gap-1 mt-1">
                  {BEAR_SKINS.map(skin => (
                    <button
                      key={skin.id}
                      onClick={() => {
                        sounds.playTap();
                        onSelectSkin(skin.id);
                        setShowSkinPicker(false);
                      }}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-extrabold transition ${
                        currentSkin === skin.id
                          ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 border border-amber-300/50'
                          : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <BearIcon skinId={skin.id} className="h-6 w-6" />
                      <span>{skin.name}</span>
                      {currentSkin === skin.id && <span className="ml-auto text-xs">✓</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sound Mute Toggle */}
          <button
            onClick={handleToggleMute}
            title={isMuted ? '开启声音' : '静音'}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300 shadow-sm border border-stone-200 dark:border-slate-700 hover:scale-105 active:scale-95 transition"
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5 text-red-500" />
            ) : (
              <Volume2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            )}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => {
              sounds.playTap();
              onToggleDarkMode();
            }}
            title={darkMode ? '浅色模式' : '深色模式'}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-stone-300 shadow-sm border border-stone-200 dark:border-slate-700 hover:scale-105 active:scale-95 transition"
          >
            {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-600" />}
          </button>

          {/* Rules / Help Button */}
          <button
            onClick={() => {
              sounds.playTap();
              onOpenRules();
            }}
            title="游戏规则"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm hover:bg-amber-600 hover:scale-105 active:scale-95 transition"
          >
            <HelpCircle className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
