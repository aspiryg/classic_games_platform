import React, { createContext, useContext, useReducer, useCallback, useRef, useEffect } from "react";
import type {
  MinesweeperState,
  Difficulty,
  DifficultyConfig,
  GameStats,
  Board,
} from "../types/minesweeperTypes";
import { DIFFICULTY_PRESETS } from "../types/minesweeperTypes";
import * as Logic from "../utils/minesweeperLogic";

// ---- Actions ----

type Action =
  | { type: "NEW_GAME"; difficulty: Difficulty; config: DifficultyConfig }
  | { type: "FIRST_CLICK"; row: number; col: number }
  | { type: "REVEAL"; row: number; col: number }
  | { type: "CHORD"; row: number; col: number }
  | { type: "TOGGLE_FLAG"; row: number; col: number }
  | { type: "TICK" }
  | { type: "GAME_OVER"; won: boolean };

// ---- Initial state ----

const defaultConfig = DIFFICULTY_PRESETS.beginner;

function createInitialStats(): GameStats {
  return {
    revealedCount: 0,
    flaggedCount: 0,
    totalSafeCells: 0,
    startTime: null,
    endTime: null,
    clicks: 0,
    firstClickPosition: null,
    flagToRevealRatio: 0,
    averageDecisionTime: 0,
    clickTimestamps: [],
    riskyClicks: 0,
  };
}

function createInitialState(): MinesweeperState {
  return {
    board: Logic.initializeBoard(defaultConfig),
    status: "idle",
    difficulty: "beginner",
    config: defaultConfig,
    stats: createInitialStats(),
    minesRemaining: defaultConfig.mines,
    elapsedTime: 0,
  };
}

// ---- Reducer ----

function reducer(state: MinesweeperState, action: Action): MinesweeperState {
  switch (action.type) {
    case "NEW_GAME": {
      const config = action.config;
      return {
        board: Logic.initializeBoard(config),
        status: "idle",
        difficulty: action.difficulty,
        config,
        stats: {
          ...createInitialStats(),
          totalSafeCells: config.rows * config.cols - config.mines,
        },
        minesRemaining: config.mines,
        elapsedTime: 0,
      };
    }

    case "FIRST_CLICK": {
      const board = Logic.placeMines(
        state.board,
        state.config.mines,
        action.row,
        action.col
      );
      const result = Logic.revealCell(board, action.row, action.col);
      const now = Date.now();
      const won = Logic.checkWin(result.board);

      return {
        ...state,
        board: result.board,
        status: won ? "won" : "playing",
        stats: {
          ...state.stats,
          startTime: now,
          endTime: won ? now : null,
          revealedCount: result.revealedCount,
          clicks: 1,
          firstClickPosition: { row: action.row, col: action.col },
          clickTimestamps: [now],
          totalSafeCells: state.config.rows * state.config.cols - state.config.mines,
        },
      };
    }

    case "REVEAL": {
      if (state.status !== "playing") return state;

      const now = Date.now();
      const risk = Logic.assessClickRisk(state.board, action.row, action.col);
      const result = Logic.revealCell(state.board, action.row, action.col);
      if (result.revealedCount === 0 && !result.hitMine) return state;

      const won = !result.hitMine && Logic.checkWin(result.board);
      const newTimestamps = [...state.stats.clickTimestamps, now];
      const newRevealed = state.stats.revealedCount + result.revealedCount;
      const newClicks = state.stats.clicks + 1;

      return {
        ...state,
        board: result.board,
        status: result.hitMine ? "lost" : won ? "won" : "playing",
        stats: {
          ...state.stats,
          revealedCount: newRevealed,
          clicks: newClicks,
          clickTimestamps: newTimestamps,
          riskyClicks: risk > 0.5 ? state.stats.riskyClicks + 1 : state.stats.riskyClicks,
          flagToRevealRatio:
            state.stats.flaggedCount > 0
              ? state.stats.flaggedCount / newRevealed
              : 0,
          averageDecisionTime: computeAvgDecisionTime(newTimestamps),
          endTime: result.hitMine || won ? now : null,
        },
      };
    }

    case "CHORD": {
      if (state.status !== "playing") return state;

      const now = Date.now();
      const result = Logic.chordReveal(state.board, action.row, action.col);
      if (result.revealedCount === 0 && !result.hitMine) return state;

      const won = !result.hitMine && Logic.checkWin(result.board);
      const newTimestamps = [...state.stats.clickTimestamps, now];
      const newRevealed = state.stats.revealedCount + result.revealedCount;

      return {
        ...state,
        board: result.board,
        status: result.hitMine ? "lost" : won ? "won" : "playing",
        stats: {
          ...state.stats,
          revealedCount: newRevealed,
          clicks: state.stats.clicks + 1,
          clickTimestamps: newTimestamps,
          averageDecisionTime: computeAvgDecisionTime(newTimestamps),
          endTime: result.hitMine || won ? now : null,
        },
      };
    }

    case "TOGGLE_FLAG": {
      if (state.status !== "playing" && state.status !== "idle") return state;
      const cell = state.board[action.row][action.col];
      if (cell.state === "revealed") return state;

      const newBoard = Logic.toggleFlag(state.board, action.row, action.col);
      const wasFlagged = cell.state === "flagged";
      const newFlaggedCount = state.stats.flaggedCount + (wasFlagged ? -1 : 1);
      const newMinesRemaining = state.minesRemaining + (wasFlagged ? 1 : -1);

      return {
        ...state,
        board: newBoard,
        minesRemaining: newMinesRemaining,
        stats: {
          ...state.stats,
          flaggedCount: newFlaggedCount,
          flagToRevealRatio:
            state.stats.revealedCount > 0
              ? newFlaggedCount / state.stats.revealedCount
              : 0,
        },
      };
    }

    case "TICK": {
      if (state.status !== "playing" || !state.stats.startTime) return state;
      return {
        ...state,
        elapsedTime: Math.floor((Date.now() - state.stats.startTime) / 1000),
      };
    }

    case "GAME_OVER": {
      return {
        ...state,
        status: action.won ? "won" : "lost",
        stats: {
          ...state.stats,
          endTime: Date.now(),
        },
      };
    }

    default:
      return state;
  }
}

function computeAvgDecisionTime(timestamps: number[]): number {
  if (timestamps.length < 2) return 0;
  let totalGap = 0;
  for (let i = 1; i < timestamps.length; i++) {
    totalGap += timestamps[i] - timestamps[i - 1];
  }
  return totalGap / (timestamps.length - 1);
}

// ---- Context ----

interface MinesweeperContextValue {
  state: MinesweeperState;
  newGame: (difficulty?: Difficulty, customConfig?: DifficultyConfig) => void;
  handleCellClick: (row: number, col: number) => void;
  handleCellRightClick: (row: number, col: number) => void;
  handleCellMiddleClick: (row: number, col: number) => void;
}

const MinesweeperContext = createContext<MinesweeperContextValue | null>(null);

export const useMinesweeper = (): MinesweeperContextValue => {
  const ctx = useContext(MinesweeperContext);
  if (!ctx) throw new Error("useMinesweeper must be used within MinesweeperProvider");
  return ctx;
};

// ---- Provider ----

export const MinesweeperProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  // Timer
  useEffect(() => {
    if (state.status === "playing") {
      timerRef.current = setInterval(() => dispatch({ type: "TICK" }), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.status]);

  const newGame = useCallback(
    (difficulty: Difficulty = "beginner", customConfig?: DifficultyConfig) => {
      const config =
        difficulty === "custom" && customConfig
          ? customConfig
          : DIFFICULTY_PRESETS[difficulty as keyof typeof DIFFICULTY_PRESETS] ||
            DIFFICULTY_PRESETS.beginner;
      dispatch({ type: "NEW_GAME", difficulty, config });
    },
    []
  );

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (state.status === "won" || state.status === "lost") return;

      const cell = state.board[row][col];
      if (cell.state === "flagged") return;

      // If the game hasn't started yet, this is the first click
      if (state.status === "idle") {
        dispatch({ type: "FIRST_CLICK", row, col });
        return;
      }

      // If clicking a revealed numbered cell, try chord
      if (cell.state === "revealed" && cell.adjacentMines > 0) {
        dispatch({ type: "CHORD", row, col });
        return;
      }

      if (cell.state === "hidden") {
        dispatch({ type: "REVEAL", row, col });
      }
    },
    [state.status, state.board]
  );

  const handleCellRightClick = useCallback(
    (row: number, col: number) => {
      if (state.status === "won" || state.status === "lost") return;
      dispatch({ type: "TOGGLE_FLAG", row, col });
    },
    [state.status]
  );

  const handleCellMiddleClick = useCallback(
    (row: number, col: number) => {
      if (state.status !== "playing") return;
      const cell = state.board[row][col];
      if (cell.state === "revealed" && cell.adjacentMines > 0) {
        dispatch({ type: "CHORD", row, col });
      }
    },
    [state.status, state.board]
  );

  return (
    <MinesweeperContext.Provider
      value={{
        state,
        newGame,
        handleCellClick,
        handleCellRightClick,
        handleCellMiddleClick,
      }}
    >
      {children}
    </MinesweeperContext.Provider>
  );
};
