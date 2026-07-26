import React from 'react';
import { X, Check, AlertTriangle, ShieldCheck } from 'lucide-react';
import { BearIcon, PawMarkIcon } from './BearAvatars';

export function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-black/10 dark:ring-white/10 text-stone-800 dark:text-stone-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 dark:bg-slate-800 text-stone-500 hover:bg-stone-200 dark:hover:bg-slate-700 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-stone-100 dark:border-slate-800 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-900/40 p-2">
            <BearIcon skinId="brown" className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-xl font-black text-amber-950 dark:text-amber-100">熊熊数独 规则指南</h2>
            <p className="text-xs font-bold text-stone-400">轻松掌握 4 大核心规则</p>
          </div>
        </div>

        {/* Rules Content */}
        <div className="mt-5 space-y-5">
          {/* Rule 1 */}
          <div className="flex items-start gap-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 p-4 border border-amber-200/50 dark:border-amber-900/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500 font-black text-white text-sm">
              1
            </div>
            <div>
              <h3 className="font-extrabold text-amber-950 dark:text-amber-200 text-base">每区一熊 🎨</h3>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-300 mt-1">
                棋盘划分为若干个不同的颜色区域（Region）。每个颜色区域内必须且只能放置 <strong>1 只小熊 🐻</strong>。
              </p>
            </div>
          </div>

          {/* Rule 2 & 3 */}
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 p-4 border border-emerald-200/50 dark:border-emerald-900/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-black text-white text-sm">
              2
            </div>
            <div>
              <h3 className="font-extrabold text-emerald-950 dark:text-emerald-200 text-base">每行每列一熊 ↔️ ↕️</h3>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-300 mt-1">
                每一行（Row）和每一列（Column）也必须且只能放置 <strong>1 只小熊 🐻</strong>，不能有任何多余。
              </p>
            </div>
          </div>

          {/* Rule 4 */}
          <div className="flex items-start gap-3 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 p-4 border border-indigo-200/50 dark:border-indigo-900/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-black text-white text-sm">
              3
            </div>
            <div>
              <h3 className="font-extrabold text-indigo-950 dark:text-indigo-200 text-base">斜角隔离（熊熊安全距离） 🛡️</h3>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-300 mt-1">
                小熊极度需要独立空间！任何两只小熊<strong>不能在 8 个方向（包含对角线斜向）相邻</strong>。
              </p>
            </div>
          </div>

          {/* Practical Tips */}
          <div className="rounded-2xl bg-stone-50 dark:bg-slate-800 p-4 border border-stone-200 dark:border-slate-700">
            <h4 className="flex items-center gap-2 text-sm font-black text-stone-800 dark:text-stone-200">
              <ShieldCheck className="h-4 w-4 text-amber-500" />
              通关小技巧
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs text-stone-600 dark:text-stone-300 list-disc list-inside">
              <li>先观察包含单元格最少或形状独特的区域。</li>
              <li>放置一只小熊后，周围 8 个格子都可以标记脚印 🐾 表示“不可能放熊”。</li>
              <li>遇到困难时点击【💡 提示】按钮获取下一步逻辑提示。</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6">
          <button
            onClick={onClose}
            className="w-full rounded-2xl bg-amber-500 py-3 text-center text-sm font-black text-white shadow-lg hover:bg-amber-600 active:scale-95 transition"
          >
            明白了，开始游戏！
          </button>
        </div>
      </div>
    </div>
  );
}
