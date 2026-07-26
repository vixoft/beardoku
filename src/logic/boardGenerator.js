// Board & Region Partition Generator with Backtracking Solver

import { CELL_STATE, is8Adjacent } from './solver.js';

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Count how many solutions a puzzle has, stopping early once the limit is reached.
 */
export function countSolutions(size, regions, limit = Infinity) {
  const grid = Array.from({ length: size }, () => new Array(size).fill(CELL_STATE.EMPTY));
  const rowUsed = new Array(size).fill(false);
  const colUsed = new Array(size).fill(false);
  const regUsed = new Array(size).fill(false);
  const bearCoords = [];

  function canPlace(r, c) {
    if (rowUsed[r] || colUsed[c] || regUsed[regions[r][c]]) return false;
    for (const b of bearCoords) {
      if (is8Adjacent(r, c, b.r, b.c)) return false;
    }
    return true;
  }

  let count = 0;

  function backtrack(row) {
    if (row === size) {
      count++;
      return count >= limit;
    }

    for (const c of shuffle(Array.from({ length: size }, (_, i) => i))) {
      if (canPlace(row, c)) {
        grid[row][c] = CELL_STATE.BEAR;
        rowUsed[row] = true;
        colUsed[c] = true;
        regUsed[regions[row][c]] = true;
        bearCoords.push({ r: row, c });

        if (backtrack(row + 1)) return true;

        grid[row][c] = CELL_STATE.EMPTY;
        rowUsed[row] = false;
        colUsed[c] = false;
        regUsed[regions[row][c]] = false;
        bearCoords.pop();
      }
    }

    return false;
  }

  backtrack(0);
  return count;
}

export function hasUniqueSolution(size, regions) {
  return countSolutions(size, regions, 2) === 1;
}

/**
 * Solve a Star Battle / Queens puzzle with backtracking
 */
export function solvePuzzle(size, regions) {
  const grid = Array.from({ length: size }, () => new Array(size).fill(CELL_STATE.EMPTY));
  const rowUsed = new Array(size).fill(false);
  const colUsed = new Array(size).fill(false);
  const regUsed = new Array(size).fill(false);
  const bearCoords = [];

  function canPlace(r, c) {
    if (rowUsed[r] || colUsed[c] || regUsed[regions[r][c]]) return false;
    for (const b of bearCoords) {
      if (is8Adjacent(r, c, b.r, b.c)) return false;
    }
    return true;
  }

  function backtrack(row) {
    if (row === size) return true;

    for (const c of shuffle(Array.from({ length: size }, (_, i) => i))) {
      const reg = regions[row][c];
      if (canPlace(row, c)) {
        grid[row][c] = CELL_STATE.BEAR;
        rowUsed[row] = true;
        colUsed[c] = true;
        regUsed[reg] = true;
        bearCoords.push({ r: row, c });

        if (backtrack(row + 1)) return true;

        // Backtrack
        grid[row][c] = CELL_STATE.EMPTY;
        rowUsed[row] = false;
        colUsed[c] = false;
        regUsed[reg] = false;
        bearCoords.pop();
      }
    }
    return false;
  }

  if (backtrack(0)) {
    return { grid, solution: bearCoords };
  }
  return null;
}

/**
 * Generate valid N bears configuration first, then grow N connected color regions around each bear.
 */
export function generateRandomLevel(size = 6) {
  let attempts = 0;
  while (attempts < 100) {
    attempts++;

    // 1. Generate valid bear positions
    const bears = [];
    const rows = Array.from({ length: size }, (_, i) => i);
    const cols = Array.from({ length: size }, (_, i) => i);

    // Try to find N non-touching, non-same-col positions
    let validPlacement = true;
    for (let r = 0; r < size; r++) {
      let candidateCols = cols.filter(c => !bears.some(b => b.c === c || is8Adjacent(r, c, b.r, b.c)));
      if (candidateCols.length === 0) {
        validPlacement = false;
        break;
      }
      const chosenCol = candidateCols[Math.floor(Math.random() * candidateCols.length)];
      bears.push({ r, c: chosenCol, region: r });
    }

    if (!validPlacement || bears.length !== size) continue;

    // 2. Initialize region map: each cell gets region ID (-1 initially)
    const regions = Array.from({ length: size }, () => new Array(size).fill(-1));
    const queues = [];

    bears.forEach((b, idx) => {
      regions[b.r][b.c] = idx;
      queues.push([{ r: b.r, c: b.c }]);
    });

    // 3. Multi-source BFS growth to expand regions until all cells are filled
    let unassigned = size * size - size;
    let round = 0;

    while (unassigned > 0 && round < 200) {
      round++;
      let progress = false;

      for (let regId = 0; regId < size; regId++) {
        if (queues[regId].length === 0) continue;

        // Shuffle queue choices
        const activeCells = queues[regId];
        const randomIdx = Math.floor(Math.random() * activeCells.length);
        const cell = activeCells[randomIdx];

        const dirs = [
          { r: -1, c: 0 },
          { r: 1, c: 0 },
          { r: 0, c: -1 },
          { r: 0, c: 1 },
        ];

        // Shuffle directions
        for (let i = dirs.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [dirs[i], dirs[j]] = [dirs[j], dirs[i]];
        }

        for (const d of dirs) {
          const nr = cell.r + d.r;
          const nc = cell.c + d.c;
          if (nr >= 0 && nr < size && nc >= 0 && nc < size && regions[nr][nc] === -1) {
            regions[nr][nc] = regId;
            queues[regId].push({ r: nr, c: nc });
            unassigned--;
            progress = true;
            break;
          }
        }
      }

      if (!progress) {
        // Assign leftover unassigned cells to neighboring regions
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (regions[r][c] === -1) {
              const neighbors = [
                { r: r - 1, c },
                { r: r + 1, c },
                { r, c: c - 1 },
                { r, c: c + 1 },
              ].filter(n => n.r >= 0 && n.r < size && n.c >= 0 && n.c < size && regions[n.r][n.c] !== -1);
              if (neighbors.length > 0) {
                regions[r][c] = regions[neighbors[0].r][neighbors[0].c];
                unassigned--;
              }
            }
          }
        }
      }
    }

    const solutionCount = countSolutions(size, regions, 2);
    if (solutionCount !== 1) continue;

    // 4. Construct solution grid
    const solutionGrid = Array.from({ length: size }, () => new Array(size).fill(CELL_STATE.EMPTY));
    bears.forEach(b => {
      solutionGrid[b.r][b.c] = CELL_STATE.BEAR;
    });

    return {
      size,
      regions,
      solutionGrid,
      initialGrid: Array.from({ length: size }, () => new Array(size).fill(CELL_STATE.EMPTY)),
    };
  }

  return null;
}
