export const TETROMINOS = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: "tetris-cyan",
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "tetris-yellow",
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "tetris-purple",
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: "tetris-green",
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: "tetris-red",
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "tetris-blue",
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "tetris-orange",
  },
} as const;

export type TetrominoType = keyof typeof TETROMINOS;

export interface Position {
  x: number;
  y: number;
}

export interface Piece {
  shape: number[][];
  position: Position;
  rotation: number;
  type: TetrominoType;
  color: string;
}

export interface GameState {
  board: (string | null)[][];
  currentPiece: Piece | null;
  nextPieces: TetrominoType[];
  holdPiece: TetrominoType | null;
  canHold: boolean;
  score: number;
  level: number;
  lines: number;
  pieces: number;
  gameStatus: "playing" | "paused" | "game_over" | "not_started";
  dropTime: number;
  lastDrop: number;
  gameStartTime: number;
}

export interface GameConfig {
  configId: string;
  name: string;
  description?: string;
  initialSpeed: number;
  speedIncrease: number;
  maxSpeed: number;
  startingLevel: number;
  linesPerLevel: number;
  scoring: {
    single: number;
    double: number;
    triple: number;
    tetris: number;
    softDrop: number;
    hardDrop: number;
  };
  boardWidth: number;
  boardHeight: number;
  rewardStructure: {
    type: "linear" | "exponential" | "logarithmic";
    baseReward: number;
    riskMultiplier: number;
  };
  randomEvents: {
    enabled: boolean;
    frequency: number;
    types: string[];
  };
  theme: string;
  showNextPieces: number;
  showHoldPiece: boolean;
  showGhost: boolean;
  researchGroup?: string;
  isActive: boolean;
}

export interface SessionData {
  sessionId: string;
  anonId: string;
  gameSessionId?: string;
}
