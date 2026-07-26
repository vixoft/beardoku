// Script to generate 35 guaranteed 100% valid and verified levels for BearDoku

import fs from 'fs';
import { generateRandomLevel, solvePuzzle } from '../src/logic/boardGenerator.js';

console.log('Generating 35 mathematically verified levels...');

const levels = [];

for (let i = 1; i <= 35; i++) {
  let size = 5;
  let difficulty = '简单';

  if (i >= 1 && i <= 5) {
    size = 5;
    difficulty = '简单';
  } else if (i >= 6 && i <= 15) {
    size = 6;
    difficulty = '普通';
  } else if (i >= 16 && i <= 25) {
    size = 7;
    difficulty = '困难';
  } else {
    size = 8;
    difficulty = '大师';
  }

  let validLevel = null;
  while (!validLevel) {
    const generated = generateRandomLevel(size);
    if (generated && generated.regions) {
      const solved = solvePuzzle(size, generated.regions);
      if (solved && solved.solution.length === size) {
        validLevel = {
          id: i,
          name: i === 1 ? '关卡 1: 初识小熊' : `关卡 ${i}: 熊熊挑战 ${i}`,
          difficulty,
          size,
          regions: generated.regions,
          solutionGrid: generated.solutionGrid,
          clues: [],
          hintText: i === 1 ? '每行、每列、每个颜色区域只有1只小熊，且斜角不能相邻哦！' : '',
        };
      }
    }
  }

  levels.push(validLevel);
  console.log(`Generated Level ${i} (${size}x${size} ${difficulty}) - VERIFIED ✅`);
}

const fileContent = `// Preset levels and Level Loader for BearDoku (100% Solvability Guaranteed)

import { generateRandomLevel, solvePuzzle } from './boardGenerator.js';

export const PRESET_LEVELS = ${JSON.stringify(levels, null, 2)};

/**
 * Load a level by ID or generate random endless level
 */
export function getLevelData(levelId) {
  if (levelId === 'random') {
    const size = [6, 7, 8][Math.floor(Math.random() * 3)];
    let generated = null;
    while (!generated) {
      const candidate = generateRandomLevel(size);
      if (candidate) {
        const solved = solvePuzzle(size, candidate.regions);
        if (solved) {
          generated = candidate;
        }
      }
    }
    return {
      id: 'random',
      name: \`随机关卡 (\${size}x\${size})\`,
      difficulty: size === 6 ? '普通' : size === 7 ? '困难' : '大师',
      size,
      regions: generated.regions,
      solutionGrid: generated.solutionGrid,
      clues: [],
    };
  }

  const found = PRESET_LEVELS.find(l => l.id === Number(levelId));
  if (found) {
    // Dynamic fallback verification
    const solved = solvePuzzle(found.size, found.regions);
    if (solved) {
      const solutionGrid = Array.from({ length: found.size }, () => new Array(found.size).fill(0));
      solved.solution.forEach(b => {
        solutionGrid[b.r][b.c] = 1;
      });
      return {
        ...found,
        solutionGrid,
      };
    }
  }

  return PRESET_LEVELS[0]; // fallback level 1
}
`;

fs.writeFileSync('src/logic/levels.js', fileContent);
console.log('\nSuccessfully wrote verified levels to src/logic/levels.js! 🎉');
