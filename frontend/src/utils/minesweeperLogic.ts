import type { Board, Cell, DifficultyConfig } from "../types/minesweeperTypes";

/**
 * Create an empty board with all cells hidden and no mines.
 */
export function createEmptyBoard(rows: number, cols: number): Board {
  const board: Board = [];
  for (let r = 0; r < rows; r++) {
    const row: Cell[] = [];
    for (let c = 0; c < cols; c++) {
      row.push({
        row: r,
        col: c,
        isMine: false,
        state: "hidden",
        adjacentMines: 0,
      });
    }
    board.push(row);
  }
  return board;
}

/**
 * Place mines randomly on the board, excluding the first-click cell
 * and its immediate neighbors so the player never dies on their first click.
 */
export function placeMines(
  board: Board,
  mines: number,
  safeRow: number,
  safeCol: number
): Board {
  const rows = board.length;
  const cols = board[0].length;
  const newBoard = cloneBoard(board);

  // Collect positions that are off-limits (safe zone around first click)
  const excluded = new Set<string>();
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const nr = safeRow + dr;
      const nc = safeCol + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        excluded.add(`${nr},${nc}`);
      }
    }
  }

  let placed = 0;
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    const key = `${r},${c}`;
    if (!excluded.has(key) && !newBoard[r][c].isMine) {
      newBoard[r][c].isMine = true;
      placed++;
    }
  }

  // Calculate adjacent mine counts
  computeAdjacentCounts(newBoard);
  return newBoard;
}

/**
 * Compute adjacentMines for every cell on the board.
 */
function computeAdjacentCounts(board: Board): void {
  const rows = board.length;
  const cols = board[0].length;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].isMine) continue;
      let count = 0;
      forEachNeighbor(board, r, c, (neighbor) => {
        if (neighbor.isMine) count++;
      });
      board[r][c].adjacentMines = count;
    }
  }
}

/**
 * Reveal a cell. If the cell has 0 adjacent mines, flood-fill to reveal
 * all connected empty cells and their numbered borders.
 * Returns the new board and whether a mine was hit.
 */
export function revealCell(
  board: Board,
  row: number,
  col: number
): { board: Board; hitMine: boolean; revealedCount: number } {
  const newBoard = cloneBoard(board);
  const cell = newBoard[row][col];

  if (cell.state !== "hidden") {
    return { board: newBoard, hitMine: false, revealedCount: 0 };
  }

  if (cell.isMine) {
    // Reveal all mines
    let count = 0;
    for (const r of newBoard) {
      for (const c of r) {
        if (c.isMine) {
          c.state = "revealed";
          count++;
        }
      }
    }
    return { board: newBoard, hitMine: true, revealedCount: count };
  }

  // Flood fill from this cell
  let revealedCount = 0;
  const stack: [number, number][] = [[row, col]];

  while (stack.length > 0) {
    const [r, c] = stack.pop()!;
    const current = newBoard[r][c];

    if (current.state !== "hidden" || current.isMine) continue;

    current.state = "revealed";
    revealedCount++;

    // If this cell has no adjacent mines, expand to neighbors
    if (current.adjacentMines === 0) {
      forEachNeighbor(newBoard, r, c, (neighbor) => {
        if (neighbor.state === "hidden" && !neighbor.isMine) {
          stack.push([neighbor.row, neighbor.col]);
        }
      });
    }
  }

  return { board: newBoard, hitMine: false, revealedCount };
}

/**
 * Chord: when a revealed numbered cell is clicked and the number of
 * adjacent flags matches its count, reveal all hidden neighbors.
 * This is the standard "double-click" or "chord" move.
 */
export function chordReveal(
  board: Board,
  row: number,
  col: number
): { board: Board; hitMine: boolean; revealedCount: number } {
  const cell = board[row][col];
  if (cell.state !== "revealed" || cell.adjacentMines === 0) {
    return { board, hitMine: false, revealedCount: 0 };
  }

  let flagCount = 0;
  forEachNeighbor(board, row, col, (n) => {
    if (n.state === "flagged") flagCount++;
  });

  if (flagCount !== cell.adjacentMines) {
    return { board, hitMine: false, revealedCount: 0 };
  }

  let newBoard = cloneBoard(board);
  let totalRevealed = 0;
  let hitMine = false;

  forEachNeighbor(newBoard, row, col, (n) => {
    if (n.state === "hidden") {
      const result = revealCell(newBoard, n.row, n.col);
      newBoard = result.board;
      totalRevealed += result.revealedCount;
      if (result.hitMine) hitMine = true;
    }
  });

  return { board: newBoard, hitMine, revealedCount: totalRevealed };
}

/**
 * Toggle a flag on a hidden cell.
 */
export function toggleFlag(board: Board, row: number, col: number): Board {
  const newBoard = cloneBoard(board);
  const cell = newBoard[row][col];

  if (cell.state === "hidden") {
    cell.state = "flagged";
  } else if (cell.state === "flagged") {
    cell.state = "hidden";
  }

  return newBoard;
}

/**
 * Check if the player has won: all non-mine cells are revealed.
 */
export function checkWin(board: Board): boolean {
  for (const row of board) {
    for (const cell of row) {
      if (!cell.isMine && cell.state !== "revealed") {
        return false;
      }
    }
  }
  return true;
}

/**
 * Count how many cells are currently in each state.
 */
export function countCellStates(board: Board): {
  hidden: number;
  revealed: number;
  flagged: number;
} {
  let hidden = 0;
  let revealed = 0;
  let flagged = 0;
  for (const row of board) {
    for (const cell of row) {
      if (cell.state === "hidden") hidden++;
      else if (cell.state === "revealed") revealed++;
      else if (cell.state === "flagged") flagged++;
    }
  }
  return { hidden, revealed, flagged };
}

/**
 * Estimate how "risky" a click is based on surrounding information.
 * A cell is risky if the player has little information about it
 * (few revealed neighbors, high mine density in the area).
 */
export function assessClickRisk(board: Board, row: number, col: number): number {
  let revealedNeighbors = 0;
  let totalNeighbors = 0;
  let flaggedNeighbors = 0;

  forEachNeighbor(board, row, col, (n) => {
    totalNeighbors++;
    if (n.state === "revealed") revealedNeighbors++;
    if (n.state === "flagged") flaggedNeighbors++;
  });

  if (totalNeighbors === 0) return 1;

  // Risk is higher when fewer neighbors are revealed
  const informationRatio = revealedNeighbors / totalNeighbors;
  return 1 - informationRatio;
}

// --- Helpers ---

function forEachNeighbor(
  board: Board,
  row: number,
  col: number,
  callback: (cell: Cell) => void
): void {
  const rows = board.length;
  const cols = board[0].length;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        callback(board[nr][nc]);
      }
    }
  }
}

function cloneBoard(board: Board): Board {
  return board.map((row) =>
    row.map((cell) => ({ ...cell }))
  );
}

/**
 * Initialize a full game board for a given config (used for new game before first click).
 */
export function initializeBoard(config: DifficultyConfig): Board {
  return createEmptyBoard(config.rows, config.cols);
}
