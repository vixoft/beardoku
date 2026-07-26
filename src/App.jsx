import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { GameBoard } from './components/GameBoard';
import { GameControls } from './components/GameControls';
import { RulesModal } from './components/RulesModal';
import { LevelSelectorModal } from './components/LevelSelectorModal';
import { VictoryModal } from './components/VictoryModal';
import { getLevelData, PRESET_LEVELS } from './logic/levels';
import {
  CELL_STATE,
  getConflicts,
  getDeadEndRegions,
  isBoardSolved,
  getAutoCrossedGrid,
  findSmartHint,
} from './logic/solver';
import { sounds } from './logic/audio';

export default function App() {
  const [levelId, setLevelId] = useState(() => {
    return localStorage.getItem('beardoku_current_level') || '1';
  });
  const [levelData, setLevelData] = useState(() => getLevelData(levelId));

  const [grid, setGrid] = useState([]);
  const [history, setHistory] = useState([]);
  const [activeTool, setActiveTool] = useState(CELL_STATE.BEAR);
  const [autoCross, setAutoCross] = useState(true);
  const [currentSkin, setCurrentSkin] = useState(() => {
    return localStorage.getItem('beardoku_skin') || 'brown';
  });

  const [conflicts, setConflicts] = useState(new Set());
  const [hintCell, setHintCell] = useState(null);
  const [toast, setToast] = useState(null);

  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const [completedLevels, setCompletedLevels] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('beardoku_completed_levels')) || {};
    } catch (e) {
      return {};
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('beardoku_dark_mode') === 'true';
  });

  const [showRules, setShowRules] = useState(false);
  const [showLevelSelector, setShowLevelSelector] = useState(false);
  const [showVictory, setShowVictory] = useState(false);

  const timerRef = useRef(null);

  // Initialize board state whenever level changes
  useEffect(() => {
    const data = getLevelData(levelId);
    setLevelData(data);

    const size = data.size;
    const newGrid = Array.from({ length: size }, () => new Array(size).fill(CELL_STATE.EMPTY));

    // Place initial clues if any
    if (data.clues) {
      data.clues.forEach(clue => {
        newGrid[clue.r][clue.c] = CELL_STATE.BEAR;
      });
    }

    setGrid(newGrid);
    setHistory([]);
    setConflicts(new Set());
    setHintCell(null);
    setTimerSeconds(0);
    setIsWon(false);
    setShowVictory(false);
    localStorage.setItem('beardoku_current_level', levelId);
  }, [levelId]);

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('beardoku_dark_mode', darkMode);
  }, [darkMode]);

  // Timer effect
  useEffect(() => {
    if (!isWon) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isWon]);

  // Show temporary toast message
  const showToast = msg => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  // Save history state before mutation
  const pushHistory = currentGrid => {
    setHistory(prev => [...prev, currentGrid.map(row => [...row])]);
  };

  // Handle cell click
  const handleCellClick = (r, c) => {
    if (isWon) return;

    pushHistory(grid);
    setHintCell(null);

    const newGrid = grid.map(row => [...row]);
    const currentState = newGrid[r][c];

    let nextState;
    if (activeTool === CELL_STATE.BEAR) {
      nextState = currentState === CELL_STATE.BEAR ? CELL_STATE.EMPTY : CELL_STATE.BEAR;
    } else if (activeTool === CELL_STATE.PAW) {
      nextState = currentState === CELL_STATE.PAW ? CELL_STATE.EMPTY : CELL_STATE.PAW;
    } else if (activeTool === CELL_STATE.QUESTION) {
      nextState = currentState === CELL_STATE.QUESTION ? CELL_STATE.EMPTY : CELL_STATE.QUESTION;
    } else {
      nextState = CELL_STATE.EMPTY;
    }

    newGrid[r][c] = nextState;

    // Auto-cross 8 neighbors if Bear was placed and autoCross is enabled
    let finalGrid = newGrid;
    if (nextState === CELL_STATE.BEAR && autoCross) {
      finalGrid = getAutoCrossedGrid(newGrid, levelData.size, r, c);
      sounds.playPlaceBear();
    } else if (nextState === CELL_STATE.BEAR) {
      sounds.playPlaceBear();
    } else if (nextState === CELL_STATE.PAW) {
      sounds.playMarkPaw();
    } else if (nextState === CELL_STATE.QUESTION) {
      sounds.playTap();
    } else {
      sounds.playErase();
    }

    setGrid(finalGrid);

    // Check direct conflicts
    const currentConflicts = getConflicts(finalGrid, levelData.size, levelData.regions);
    setConflicts(currentConflicts);

    // Check dead-end regions
    const deadEnds = getDeadEndRegions(finalGrid, levelData.size, levelData.regions);

    if (currentConflicts.size > 0) {
      sounds.playError();
      showToast('⚠️ 放置冲突：小熊不能同行、同列、同区或斜角相邻！');
    } else if (deadEnds.length > 0) {
      sounds.playError();
      showToast(`⚠️ 警告：当前放置会导致 ${deadEnds[0].name} 区域无处可放小熊，请重新检查上一步！`);
    }

    // Check if board is solved
    if (isBoardSolved(finalGrid, levelData.size, levelData.regions)) {
      setIsWon(true);
      setShowVictory(true);

      const updatedCompleted = { ...completedLevels, [levelId]: true };
      setCompletedLevels(updatedCompleted);
      localStorage.setItem('beardoku_completed_levels', JSON.stringify(updatedCompleted));
    }
  };

  // Handle Undo
  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setGrid(previous);
    setHintCell(null);
    setConflicts(getConflicts(previous, levelData.size, levelData.regions));
  };

  // Handle Restart
  const handleRestart = () => {
    const size = levelData.size;
    const newGrid = Array.from({ length: size }, () => new Array(size).fill(CELL_STATE.EMPTY));
    if (levelData.clues) {
      levelData.clues.forEach(clue => {
        newGrid[clue.r][clue.c] = CELL_STATE.BEAR;
      });
    }
    setGrid(newGrid);
    setHistory([]);
    setConflicts(new Set());
    setHintCell(null);
    setTimerSeconds(0);
    setIsWon(false);
  };

  // Handle Hint
  const handleHint = () => {
    const hint = findSmartHint(grid, levelData.size, levelData.regions, levelData.solutionGrid);
    if (hint) {
      setHintCell({ r: hint.r, c: hint.c });
      showToast(`💡 提示：${hint.message}`);
    } else {
      showToast('💡 当前棋盘没有明显的唯一推理步骤，请再仔细想想或检查是否有错！');
    }
  };

  // Count placed bears
  const countBears = () => {
    let count = 0;
    grid.forEach(row =>
      row.forEach(cell => {
        if (cell === CELL_STATE.BEAR) count++;
      })
    );
    return count;
  };

  // Go to next level
  const handleNextLevel = () => {
    if (levelId === 'random') {
      setLevelId('random');
    } else {
      const nextId = Number(levelId) + 1;
      if (nextId <= PRESET_LEVELS.length) {
        setLevelId(String(nextId));
      } else {
        setLevelId('random');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6EF] dark:bg-slate-950 text-stone-800 dark:text-stone-100 flex flex-col font-sans transition-colors">
      {/* Top Header */}
      <Header
        levelData={levelData}
        currentSkin={currentSkin}
        onSelectSkin={skin => {
          setCurrentSkin(skin);
          localStorage.setItem('beardoku_skin', skin);
        }}
        onOpenLevelSelector={() => setShowLevelSelector(true)}
        onOpenRules={() => setShowRules(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 max-w-xl mx-auto w-full">
        {/* Toast Notification */}
        {toast && (
          <div className="mb-3 rounded-full bg-stone-900/90 dark:bg-stone-100/90 text-white dark:text-stone-900 px-5 py-2 text-xs font-bold shadow-lg animate-in fade-in zoom-in-95 text-center">
            {toast}
          </div>
        )}

        {/* Board View */}
        <GameBoard
          grid={grid}
          size={levelData.size}
          regions={levelData.regions}
          conflicts={conflicts}
          hintCell={hintCell}
          currentSkin={currentSkin}
          onCellClick={handleCellClick}
          clues={levelData.clues}
        />

        {/* Gameplay Controls */}
        <GameControls
          activeTool={activeTool}
          onChangeTool={setActiveTool}
          autoCross={autoCross}
          onToggleAutoCross={() => setAutoCross(!autoCross)}
          onHint={handleHint}
          onUndo={handleUndo}
          onRestart={handleRestart}
          bearCount={countBears()}
          totalBears={levelData.size}
          timerSeconds={timerSeconds}
          currentSkin={currentSkin}
        />
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs font-semibold text-stone-400 dark:text-stone-600">
        熊熊数独 (BearDoku) &copy; 2026 &bull; 打造更温馨有爱的逻辑解谜体验
      </footer>

      {/* Modals */}
      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
      <LevelSelectorModal
        isOpen={showLevelSelector}
        onClose={() => setShowLevelSelector(false)}
        currentLevelId={levelId}
        onSelectLevel={id => setLevelId(String(id))}
        completedLevels={completedLevels}
      />
      <VictoryModal
        isOpen={showVictory}
        levelData={levelData}
        timerSeconds={timerSeconds}
        currentSkin={currentSkin}
        onNextLevel={handleNextLevel}
        onReplay={() => {
          setShowVictory(false);
          handleRestart();
        }}
      />
    </div>
  );
}
