import { TETROMINOS } from "../types/gameTypes";
import type {
  TetrominoType,
  Piece,
  Position,
  GameState,
} from "../types/gameTypes";

export const createEmptyBoard = (
  width: number,
  height: number
): (string | null)[][] => {
  return Array(height)
    .fill(null)
    .map(() => Array(width).fill(null));
};

export const getRandomTetromino = (): TetrominoType => {
  const pieces = Object.keys(TETROMINOS) as TetrominoType[];
  return pieces[Math.floor(Math.random() * pieces.length)];
};

export const createPiece = (type: TetrominoType, boardWidth: number): Piece => {
  const tetromino = TETROMINOS[type];
  return {
    shape: tetromino.shape.map((row) => [...row]), // Deep copy
    position: {
      x: Math.floor(boardWidth / 2) - Math.floor(tetromino.shape[0].length / 2),
      y: 0,
    },
    rotation: 0,
    type,
    color: tetromino.color,
  };
};

export const rotatePiece = (piece: Piece): Piece => {
  const rotated = piece.shape[0].map((_, index) =>
    piece.shape.map((row) => row[index]).reverse()
  );

  return {
    ...piece,
    shape: rotated,
    rotation: (piece.rotation + 1) % 4,
  };
};

export const isValidPosition = (
  board: (string | null)[][],
  piece: Piece,
  newPosition: Position
): boolean => {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        // Get the new position
        const newX = newPosition.x + x;
        const newY = newPosition.y + y;

        // Check left and right boundaries
        if (newX < 0 || newX >= board[0].length) {
          return false;
        }

        // Check bottom boundary
        if (newY >= board.length) {
          return false;
        }

        // Check collision with existing pieces (allow negative Y for spawn)
        if (newY >= 0 && board[newY][newX]) {
          return false;
        }
      }
    }
  }
  return true;
};

/**
 * Places a tetromino piece on the game board.
 * @param board The current game board.
 * @param piece The tetromino piece to place.
 * @returns The updated game board with the piece placed.
 */
export const placePiece = (
  board: (string | null)[][],
  piece: Piece
): (string | null)[][] => {
  const newBoard = board.map((row) => [...row]);

  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] && piece.position.y + y >= 0) {
        newBoard[piece.position.y + y][piece.position.x + x] = piece.color;
      }
    }
  }

  return newBoard;
};

export const clearLines = (
  board: (string | null)[][]
): {
  newBoard: (string | null)[][];
  linesCleared: number;
  clearedLineIndices: number[];
} => {
  const clearedLineIndices: number[] = [];

  // Find complete lines
  board.forEach((row, index) => {
    if (row.every((cell) => cell !== null)) {
      clearedLineIndices.push(index);
    }
  });

  // Remove complete lines
  const newBoard = board.filter(
    (row, index) => !clearedLineIndices.includes(index)
  );
  const linesCleared = clearedLineIndices.length;

  // Add empty rows at the top
  while (newBoard.length < board.length) {
    newBoard.unshift(Array(board[0].length).fill(null));
  }

  return { newBoard, linesCleared, clearedLineIndices };
};

export const calculateScore = (
  linesCleared: number,
  level: number,
  scoring: any,
  softDropLines = 0,
  hardDropLines = 0
): number => {
  let score =
    softDropLines * scoring.softDrop + hardDropLines * scoring.hardDrop;

  switch (linesCleared) {
    case 1:
      score += scoring.single * (level + 1);
      break;
    case 2:
      score += scoring.double * (level + 1);
      break;
    case 3:
      score += scoring.triple * (level + 1);
      break;
    case 4:
      score += scoring.tetris * (level + 1);
      break;
  }

  return score;
};

export const calculateLevel = (
  lines: number,
  startingLevel: number,
  linesPerLevel: number
): number => {
  return startingLevel + Math.floor(lines / linesPerLevel);
};

export const calculateDropTime = (
  level: number,
  initialSpeed: number,
  speedIncrease: number,
  maxSpeed: number
): number => {
  const speed = initialSpeed * Math.pow(speedIncrease, level - 1);
  return Math.max(speed, maxSpeed);
};

export const getGhostPiece = (
  board: (string | null)[][],
  piece: Piece
): Piece => {
  let ghostPiece = {
    ...piece,
    position: { ...piece.position },
    shape: piece.shape.map((row) => [...row]),
  };

  while (
    isValidPosition(board, ghostPiece, {
      x: ghostPiece.position.x,
      y: ghostPiece.position.y + 1,
    })
  ) {
    ghostPiece.position.y += 1;
  }

  return ghostPiece;
};

export const calculateStackHeight = (board: (string | null)[][]): number => {
  for (let y = 0; y < board.length; y++) {
    if (board[y].some((cell) => cell !== null)) {
      return board.length - y;
    }
  }
  return 0;
};

export const analyzeRiskLevel = (
  board: (string | null)[][],
  piece: Piece,
  position: Position
): number => {
  const height = board.length - position.y;
  const maxHeight = board.length;
  const heightRisk = height / maxHeight;

  // Count holes below the piece
  let holesBelow = 0;
  for (let x = position.x; x < position.x + piece.shape[0].length; x++) {
    if (x >= 0 && x < board[0].length) {
      for (let y = position.y + piece.shape.length; y < board.length; y++) {
        if (!board[y][x]) {
          holesBelow++;
        }
      }
    }
  }

  const holeRisk = Math.min(holesBelow / 10, 0.3); // Cap hole risk at 0.3

  return Math.min(heightRisk + holeRisk, 1);
};

export const getLineTypeName = (linesCleared: number): string => {
  switch (linesCleared) {
    case 1:
      return "Single";
    case 2:
      return "Double";
    case 3:
      return "Triple";
    case 4:
      return "Tetris";
    default:
      return "";
  }
};

export const formatTime = (milliseconds: number): string => {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};
