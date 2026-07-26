// Verification script to check all preset levels for solvability and correctness

import { PRESET_LEVELS } from '../src/logic/levels.js';
import { solvePuzzle, countSolutions } from '../src/logic/boardGenerator.js';
import { is8Adjacent, CELL_STATE } from '../src/logic/solver.js';

console.log(`Verifying ${PRESET_LEVELS.length} preset levels...`);

let failed = 0;

PRESET_LEVELS.forEach(level => {
  const { id, name, size, regions, clues = [] } = level;

  // 1. Check grid size and region IDs
  if (!regions || regions.length !== size || regions.some(r => r.length !== size)) {
    console.error(`❌ Level ${id} (${name}): Invalid region matrix size!`);
    failed++;
    return;
  }

  // Check region count and connectivity
  const regionSet = new Set();
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      regionSet.add(regions[r][c]);
    }
  }

  if (regionSet.size !== size) {
    console.error(`❌ Level ${id} (${name}): Region count is ${regionSet.size}, expected ${size}!`);
    failed++;
    return;
  }

  // 2. Solve puzzle using solver
  const solved = solvePuzzle(size, regions);

  if (!solved) {
    console.error(`❌ Level ${id} (${name}): SOLVER CANNOT FIND ANY VALID SOLUTION! Level is impossible!`);
    failed++;
    return;
  }

  // 3. Verify the puzzle has a unique solution
  const solutionCount = countSolutions(size, regions, 2);
  if (solutionCount !== 1) {
    console.error(`❌ Level ${id} (${name}): Expected exactly 1 solution but found ${solutionCount}!`);
    failed++;
    return;
  }

  // 4. Verify clues fit the solution
  if (clues.length > 0) {
    const clueFits = clues.every(clue => {
      return solved.solution.some(b => b.r === clue.r && b.c === clue.c);
    });
    if (!clueFits) {
      console.error(`❌ Level ${id} (${name}): Clues do not match solver solution!`);
      failed++;
      return;
    }
  }

  // 5. Verify solution properties (1 per row, 1 per col, 1 per region, no 8-neighbor)
  const bearCoords = solved.solution;
  if (bearCoords.length !== size) {
    console.error(`❌ Level ${id} (${name}): Solution has ${bearCoords.length} bears instead of ${size}`);
    failed++;
    return;
  }

  const rows = new Set(bearCoords.map(b => b.r));
  const cols = new Set(bearCoords.map(b => b.c));
  const regs = new Set(bearCoords.map(b => regions[b.r][b.c]));

  if (rows.size !== size || cols.size !== size || regs.size !== size) {
    console.error(`❌ Level ${id} (${name}): Solution violates row/col/region uniqueness!`);
    failed++;
    return;
  }

  for (let i = 0; i < bearCoords.length; i++) {
    for (let j = i + 1; j < bearCoords.length; j++) {
      if (is8Adjacent(bearCoords[i].r, bearCoords[i].c, bearCoords[j].r, bearCoords[j].c)) {
        console.error(`❌ Level ${id} (${name}): Solution contains 8-adjacent bears!`);
        failed++;
        return;
      }
    }
  }

  console.log(`✅ Level ${id} (${name}) is 100% valid!`);
});

if (failed > 0) {
  console.error(`\nFAILED: ${failed} levels have errors!`);
  process.exit(1);
} else {
  console.log(`\nALL LEVELS PASSED VERIFICATION! 🎉`);
}
