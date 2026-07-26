// BearDoku Rules & Solver Engine with Question Mark & Dead-End Diagnostics

export const CELL_STATE = {
  EMPTY: 0,
  BEAR: 1,     // 🐻 Place Bear
  PAW: 2,      // 🐾 Place Paw (Impossible spot)
  QUESTION: 3, // ❓ Place Question Mark (Uncertain spot)
};

/**
 * Palette of pleasant region colors (macaron pastel theme)
 */
export const REGION_COLORS = [
  '#6CB6DC', // Soft Blue (Region 0)
  '#A9D893', // Mint Green (Region 1)
  '#D896B3', // Soft Pink/Lilac (Region 2)
  '#E8C94F', // Warm Butter Yellow (Region 3)
  '#67C5BF', // Soft Teal (Region 4)
  '#DD84CB', // Orchid Purple (Region 5)
  '#F5A623', // Soft Amber (Region 6)
  '#FF7675', // Coral Red (Region 7)
  '#74B9FF', // Sky Blue (Region 8)
  '#A29BFE', // Soft Periwinkle (Region 9)
];

export const REGION_NAMES = [
  '蓝色', '绿色', '粉色', '黄色', '青色',
  '紫色', '橙色', '红色', '天蓝', '浅紫'
];

/**
 * Check if 2 coordinates are adjacent in any of the 8 directions (3x3 neighborhood)
 */
export function is8Adjacent(r1, c1, r2, c2) {
  return Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1;
}

/**
 * Find all rule-violating bear cells on the current board.
 * Returns a Set of "r,c" string keys.
 */
export function getConflicts(grid, size, regions) {
  const conflicts = new Set();
  const bearCells = [];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === CELL_STATE.BEAR) {
        bearCells.push({ r, c, region: regions[r][c] });
      }
    }
  }

  for (let i = 0; i < bearCells.length; i++) {
    for (let j = i + 1; j < bearCells.length; j++) {
      const b1 = bearCells[i];
      const b2 = bearCells[j];

      let isConflict = false;

      // Rule 2: Same Row
      if (b1.r === b2.r) isConflict = true;

      // Rule 3: Same Column
      if (b1.c === b2.c) isConflict = true;

      // Rule 1: Same Region
      if (b1.region === b2.region) isConflict = true;

      // Rule 4: 8-Neighborhood Adjacency
      if (is8Adjacent(b1.r, b1.c, b2.r, b2.c)) isConflict = true;

      if (isConflict) {
        conflicts.add(`${b1.r},${b1.c}`);
        conflicts.add(`${b2.r},${b2.c}`);
      }
    }
  }

  return conflicts;
}

/**
 * Detect dead-end regions: Regions that have NO bears yet, but ZERO remaining valid candidate cells!
 */
export function getDeadEndRegions(grid, size, regions) {
  const deadEndRegions = [];

  for (let regId = 0; regId < size; regId++) {
    // Check if region already has a bear
    let hasBear = false;
    const regionCells = [];

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (regions[r][c] === regId) {
          if (grid[r][c] === CELL_STATE.BEAR) {
            hasBear = true;
          }
          regionCells.push({ r, c });
        }
      }
    }

    if (hasBear) continue;

    // Region has no bear yet. Count how many cells in this region can validly hold a bear
    let validCount = 0;
    for (const cell of regionCells) {
      if (grid[cell.r][cell.c] === CELL_STATE.EMPTY || grid[cell.r][cell.c] === CELL_STATE.QUESTION) {
        if (isValidBearPlacement(grid, size, regions, cell.r, cell.c)) {
          validCount++;
        }
      }
    }

    if (validCount === 0) {
      deadEndRegions.push({
        id: regId,
        name: REGION_NAMES[regId % REGION_NAMES.length],
        color: REGION_COLORS[regId % REGION_COLORS.length],
      });
    }
  }

  return deadEndRegions;
}

/**
 * Checks whether a candidate bear can be placed at (r, c) without breaking rules with existing bears.
 */
export function isValidBearPlacement(grid, size, regions, r, c) {
  const currentRegion = regions[r][c];

  for (let nr = 0; nr < size; nr++) {
    for (let nc = 0; nc < size; nc++) {
      if (nr === r && nc === c) continue;
      if (grid[nr][nc] === CELL_STATE.BEAR) {
        // Same row, col, or region
        if (nr === r || nc === c || regions[nr][nc] === currentRegion) {
          return false;
        }
        // 8-neighbor
        if (is8Adjacent(r, c, nr, nc)) {
          return false;
        }
      }
    }
  }
  return true;
}

/**
 * Auto-fill 8 surrounding cells with Paw marks when a Bear is placed at (r, c)
 */
export function getAutoCrossedGrid(grid, size, r, c) {
  const newGrid = grid.map(row => [...row]);
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
        if (newGrid[nr][nc] === CELL_STATE.EMPTY || newGrid[nr][nc] === CELL_STATE.QUESTION) {
          newGrid[nr][nc] = CELL_STATE.PAW;
        }
      }
    }
  }
  return newGrid;
}

/**
 * Check if current board state is completely and correctly solved.
 */
export function isBoardSolved(grid, size, regions) {
  let bearCount = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === CELL_STATE.BEAR) bearCount++;
    }
  }
  if (bearCount !== size) return false;

  const conflicts = getConflicts(grid, size, regions);
  if (conflicts.size > 0) return false;

  const rows = new Array(size).fill(0);
  const cols = new Array(size).fill(0);
  const regMap = new Array(size).fill(0);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === CELL_STATE.BEAR) {
        rows[r]++;
        cols[c]++;
        regMap[regions[r][c]]++;
      }
    }
  }

  return (
    rows.every(v => v === 1) &&
    cols.every(v => v === 1) &&
    regMap.every(v => v === 1)
  );
}

/**
 * Find a smart hint for the player
 */
export function findSmartHint(grid, size, regions, solutionGrid) {
  if (solutionGrid) {
    // Check if any placed bear is WRONG according to solution
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c] === CELL_STATE.BEAR && solutionGrid[r][c] !== CELL_STATE.BEAR) {
          return {
            type: 'REMOVE_WRONG_BEAR',
            r,
            c,
            message: `位置 (${r + 1}, ${c + 1}) 的小熊放错了，请移除！`,
          };
        }
      }
    }

    // Find a correct bear location that is currently empty or paw
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (solutionGrid[r][c] === CELL_STATE.BEAR && grid[r][c] !== CELL_STATE.BEAR) {
          return {
            type: 'PLACE_BEAR',
            r,
            c,
            message: `尝试在第 ${r + 1} 行，第 ${c + 1} 列放置一只小熊 🐻`,
          };
        }
      }
    }
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === CELL_STATE.EMPTY) {
        if (!isValidBearPlacement(grid, size, regions, r, c)) {
          return {
            type: 'MARK_PAW',
            r,
            c,
            message: `格子 (${r + 1}, ${c + 1}) 无法放置小熊，可标记脚印 🐾`,
          };
        }
      }
    }
  }

  return null;
}
