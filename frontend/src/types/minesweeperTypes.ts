export type CellState = "hidden" | "revealed" | "flagged";

export interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  state: CellState;
  adjacentMines: number;
}

export type Board = Cell[][];

export type Difficulty = "beginner" | "intermediate" | "expert" | "custom";

export interface DifficultyConfig {
  label: string;
  rows: number;
  cols: number;
  mines: number;
}

export const DIFFICULTY_PRESETS: Record<Exclude<Difficulty, "custom">, DifficultyConfig> = {
  beginner: { label: "Beginner", rows: 9, cols: 9, mines: 10 },
  intermediate: { label: "Intermediate", rows: 16, cols: 16, mines: 40 },
  expert: { label: "Expert", rows: 16, cols: 30, mines: 99 },
};

export type GameStatus = "idle" | "playing" | "won" | "lost";

export interface GameStats {
  revealedCount: number;
  flaggedCount: number;
  totalSafeCells: number;
  startTime: number | null;
  endTime: number | null;
  clicks: number;
  // Research-specific
  firstClickPosition: { row: number; col: number } | null;
  flagToRevealRatio: number;
  averageDecisionTime: number;
  clickTimestamps: number[];
  riskyClicks: number; // clicks on cells with high adjacent uncertainty
}

export interface MinesweeperState {
  board: Board;
  status: GameStatus;
  difficulty: Difficulty;
  config: DifficultyConfig;
  stats: GameStats;
  minesRemaining: number;
  elapsedTime: number;
}
