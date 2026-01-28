import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
} from "react";
import { v4 as uuidv4 } from "uuid";
import type {
  GameState,
  GameConfig,
  Piece,
  Position,
} from "../types/gameTypes";
import { apiService } from "../services/apiService";
import * as GameLogic from "../utils/gameLogic";

interface GameContextType {
  gameState: GameState;
  gameConfig: GameConfig | null;
  sessionId: string | null;
  gameSessionId: string | null;
  actions: {
    initializeSession: () => Promise<void>;
    loadGameConfig: (configId: string) => Promise<void>;
    startNewGame: () => Promise<void>;
    pauseGame: () => void;
    resumeGame: () => void;
    endGame: (
      reason: "game_over" | "quit" | "time_limit" | "target_reached"
    ) => Promise<void>;
    movePiece: (direction: "left" | "right" | "down") => Promise<void>;
    rotatePiece: () => Promise<void>;
    hardDrop: () => Promise<void>;
    holdPiece: () => Promise<void>;
    updateGameState: (updates: Partial<GameState>) => void;
    placePieceAndSpawnNew: () => Promise<void>;
  };
  analytics: {
    recordMove: (
      action: string,
      position: Position,
      rotation: number
    ) => Promise<void>;
    recordDecision: (
      situation: string,
      choice: string,
      context: any
    ) => Promise<void>;
  };
}

type GameAction =
  | { type: "SET_GAME_STATE"; payload: Partial<GameState> }
  | { type: "SET_CONFIG"; payload: GameConfig }
  | {
      type: "SET_SESSION";
      payload: { sessionId: string; gameSessionId?: string };
    }
  | { type: "UPDATE_SCORE"; payload: number }
  | { type: "PLACE_PIECE" }
  | { type: "GAME_OVER" }
  | { type: "PAUSE_GAME" }
  | { type: "RESUME_GAME" }
  | { type: "RESET_GAME" };

const initialGameState: GameState = {
  board: [],
  currentPiece: null,
  nextPieces: [],
  holdPiece: null,
  canHold: true,
  score: 0,
  level: 1,
  lines: 0,
  pieces: 0,
  gameStatus: "not_started",
  dropTime: 1000,
  lastDrop: 0,
  gameStartTime: 0,
};

const gameReducer = (state: any, action: GameAction): any => {
  switch (action.type) {
    case "SET_GAME_STATE":
      return { ...state, gameState: { ...state.gameState, ...action.payload } };
    case "SET_CONFIG":
      return { ...state, gameConfig: action.payload };
    case "SET_SESSION":
      return {
        ...state,
        sessionId: action.payload.sessionId,
        gameSessionId: action.payload.gameSessionId || state.gameSessionId,
      };
    case "UPDATE_SCORE":
      return {
        ...state,
        gameState: {
          ...state.gameState,
          score: state.gameState.score + action.payload,
        },
      };
    case "PLACE_PIECE":
      return {
        ...state,
        gameState: { ...state.gameState, pieces: state.gameState.pieces + 1 },
      };
    case "GAME_OVER":
      return {
        ...state,
        gameState: { ...state.gameState, gameStatus: "game_over" },
      };
    case "PAUSE_GAME":
      return {
        ...state,
        gameState: { ...state.gameState, gameStatus: "paused" },
      };
    case "RESUME_GAME":
      return {
        ...state,
        gameState: { ...state.gameState, gameStatus: "playing" },
      };
    case "RESET_GAME":
      return {
        ...state,
        gameState: { ...initialGameState, board: state.gameState.board },
        gameSessionId: null,
      };
    default:
      return state;
  }
};

const GameContext = createContext<GameContextType | null>(null);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(gameReducer, {
    gameState: initialGameState,
    gameConfig: null,
    sessionId: null,
    gameSessionId: null,
  });

  const initializeSession = useCallback(async () => {
    try {
      const anonId = localStorage.getItem("tetris_anon_id") || uuidv4();
      localStorage.setItem("tetris_anon_id", anonId);

      const response = await apiService.createSession({
        anonId,
        meta: {
          ua: navigator.userAgent,
        },
      });

      if (response.success && response.data) {
        dispatch({
          type: "SET_SESSION",
          payload: { sessionId: response.data.sessionId },
        });
        console.log("✅ Session initialized:", response.data.sessionId);
      }
    } catch (error) {
      console.error("❌ Failed to initialize session:", error);
    }
  }, []);

  const loadGameConfig = useCallback(async (configId: string) => {
    try {
      const response = await apiService.getGameConfig(configId);
      if (response.success && response.data) {
        dispatch({ type: "SET_CONFIG", payload: response.data });

        // Initialize board with config dimensions
        const emptyBoard = GameLogic.createEmptyBoard(
          response.data.boardWidth,
          response.data.boardHeight
        );

        dispatch({
          type: "SET_GAME_STATE",
          payload: {
            board: emptyBoard,
            level: response.data.startingLevel,
            dropTime: response.data.initialSpeed,
          },
        });

        console.log("✅ Game config loaded:", response.data.name);
      }
    } catch (error) {
      console.error("❌ Failed to load game config:", error);
    }
  }, []);

  const startNewGame = useCallback(async () => {
    if (!state.sessionId || !state.gameConfig) {
      // state.sessionId = "68d5fb33b472a21e770aa3f2"; // For testing without backend
      // state.gameConfig = "68d5e0bd5c874d57f08d50b2"; // For testing without backend
      console.error("❌ Session or config not initialized");
      return;
    }

    try {
      const gameId = uuidv4();
      const response = await apiService.createGameSession({
        sessionId: state.sessionId,
        configId: state.gameConfig.configId,
        gameId,
      });

      if (response.success && response.data) {
        dispatch({
          type: "SET_SESSION",
          payload: {
            sessionId: state.sessionId,
            gameSessionId: response.data.gameSessionId,
          },
        });

        // Initialize game state
        const nextPieces = Array(state.gameConfig.showNextPieces)
          .fill(null)
          .map(() => GameLogic.getRandomTetromino());

        const currentPiece = GameLogic.createPiece(
          nextPieces[0],
          state.gameConfig.boardWidth
        );

        const gameStartTime = Date.now();

        dispatch({
          type: "SET_GAME_STATE",
          payload: {
            currentPiece,
            nextPieces: nextPieces
              .slice(1)
              .concat([GameLogic.getRandomTetromino()]),
            gameStatus: "playing",
            score: 0,
            lines: 0,
            pieces: 0,
            canHold: true,
            holdPiece: null,
            lastDrop: gameStartTime,
            gameStartTime,
          },
        });

        console.log("🎮 New game started!");
      }
    } catch (error) {
      console.error("❌ Failed to start new game:", error);
    }
  }, [state.sessionId, state.gameConfig]);

  const endGame = useCallback(
    async (reason: "game_over" | "quit" | "time_limit" | "target_reached") => {
      if (!state.gameSessionId) return;

      try {
        await apiService.endGameSession(state.gameSessionId, {
          endReason: reason,
          finalBoard: state.gameState.board,
        });

        dispatch({ type: "RESET_GAME" });
        console.log("🏁 Game ended:", reason);
      } catch (error) {
        console.error("❌ Failed to end game:", error);
      }
    },
    [state.gameSessionId, state.gameState.board]
  );

  const recordMove = useCallback(
    async (action: string, position: Position, rotation: number) => {
      if (!state.gameSessionId || !state.gameState.currentPiece) return;

      try {
        await apiService.addMove(state.gameSessionId, {
          piece: state.gameState.currentPiece.type,
          action: action as any,
          position,
          rotation,
        });
      } catch (error) {
        console.error("❌ Failed to record move:", error);
      }
    },
    [state.gameSessionId, state.gameState.currentPiece]
  );

  const recordDecision = useCallback(
    async (situation: string, choice: string, context: any) => {
      if (!state.gameSessionId) return;

      try {
        await apiService.addDecisionPoint(state.gameSessionId, {
          situation,
          choice,
          context: {
            currentScore: state.gameState.score,
            currentLevel: state.gameState.level,
            stackHeight: GameLogic.calculateStackHeight(state.gameState.board),
            timeElapsed: Date.now() - state.gameState.gameStartTime,
            ...context,
          },
        });
      } catch (error) {
        console.error("❌ Failed to record decision:", error);
      }
    },
    [state.gameSessionId, state.gameState]
  );

  // Game action implementations
  const movePiece = useCallback(
    async (direction: "left" | "right" | "down") => {
      if (
        !state.gameState.currentPiece ||
        state.gameState.gameStatus !== "playing"
      )
        return;

      const piece = state.gameState.currentPiece;
      let newPosition: Position;

      switch (direction) {
        case "left":
          newPosition = { x: piece.position.x - 1, y: piece.position.y };
          break;
        case "right":
          newPosition = { x: piece.position.x + 1, y: piece.position.y };
          break;
        case "down":
          newPosition = { x: piece.position.x, y: piece.position.y + 1 };
          break;
      }

      if (
        GameLogic.isValidPosition(state.gameState.board, piece, newPosition)
      ) {
        const updatedPiece = { ...piece, position: newPosition };
        dispatch({
          type: "SET_GAME_STATE",
          payload: { currentPiece: updatedPiece },
        });

        await recordMove(
          direction === "down" ? "soft_drop" : `move_${direction}`,
          newPosition,
          piece.rotation
        );
      } else if (direction === "down") {
        // Piece can't move down, place it
        await placePieceAndSpawnNew();
      }
    },
    [state.gameState, recordMove]
  );

  const rotatePiece = useCallback(async () => {
    if (
      !state.gameState.currentPiece ||
      state.gameState.gameStatus !== "playing"
    )
      return;

    const rotated = GameLogic.rotatePiece(state.gameState.currentPiece);

    if (
      GameLogic.isValidPosition(
        state.gameState.board,
        rotated,
        rotated.position
      )
    ) {
      dispatch({
        type: "SET_GAME_STATE",
        payload: { currentPiece: rotated },
      });

      await recordMove("rotate", rotated.position, rotated.rotation);
    }
  }, [state.gameState, recordMove]);

  const hardDrop = useCallback(async () => {
    if (
      !state.gameState.currentPiece ||
      state.gameState.gameStatus !== "playing"
    )
      return;

    const ghostPiece = GameLogic.getGhostPiece(
      state.gameState.board,
      state.gameState.currentPiece
    );
    const dropDistance =
      ghostPiece.position.y - state.gameState.currentPiece.position.y;

    dispatch({
      type: "SET_GAME_STATE",
      payload: { currentPiece: ghostPiece },
    });

    await recordMove("hard_drop", ghostPiece.position, ghostPiece.rotation);
    await recordDecision("hard_drop", "risky_move", {
      dropDistance,
      stackHeight: GameLogic.calculateStackHeight(state.gameState.board),
    });

    // Place piece immediately after hard drop
    setTimeout(() => placePieceAndSpawnNew(), 50);
  }, [state.gameState, recordMove, recordDecision]);

  const holdPiece = useCallback(async () => {
    if (
      !state.gameState.currentPiece ||
      !state.gameState.canHold ||
      !state.gameConfig?.showHoldPiece
    )
      return;

    const currentType = state.gameState.currentPiece.type;
    const heldType = state.gameState.holdPiece;

    let newCurrentPiece: Piece;

    if (heldType) {
      // Swap with held piece
      newCurrentPiece = GameLogic.createPiece(
        heldType,
        state.gameConfig.boardWidth
      );
    } else {
      // Take next piece
      newCurrentPiece = GameLogic.createPiece(
        state.gameState.nextPieces[0],
        state.gameConfig.boardWidth
      );

      // Update next pieces
      dispatch({
        type: "SET_GAME_STATE",
        payload: {
          nextPieces: [
            ...state.gameState.nextPieces.slice(1),
            GameLogic.getRandomTetromino(),
          ],
        },
      });
    }

    dispatch({
      type: "SET_GAME_STATE",
      payload: {
        currentPiece: newCurrentPiece,
        holdPiece: currentType,
        canHold: false,
      },
    });

    await recordDecision("hold_piece", "strategic_hold", {
      heldPiece: currentType,
      currentScore: state.gameState.score,
    });
  }, [state.gameState, state.gameConfig, recordDecision]);

  const placePieceAndSpawnNew = useCallback(async () => {
    if (!state.gameState.currentPiece || !state.gameConfig) return;

    // Place the current piece on the board
    const newBoard = GameLogic.placePiece(
      state.gameState.board,
      state.gameState.currentPiece
    );

    // Check for line clears
    const { newBoard: clearedBoard, linesCleared } =
      GameLogic.clearLines(newBoard);

    // Calculate score
    const scoreGained = GameLogic.calculateScore(
      linesCleared,
      state.gameState.level,
      state.gameConfig.scoring
    );

    // Update level
    const newTotalLines = state.gameState.lines + linesCleared;
    const newLevel = GameLogic.calculateLevel(
      newTotalLines,
      state.gameConfig.startingLevel,
      state.gameConfig.linesPerLevel
    );

    // Calculate new drop time
    const newDropTime = GameLogic.calculateDropTime(
      newLevel,
      state.gameConfig.initialSpeed,
      state.gameConfig.speedIncrease,
      state.gameConfig.maxSpeed
    );

    // Get next piece
    const nextPiece = GameLogic.createPiece(
      state.gameState.nextPieces[0],
      state.gameConfig.boardWidth
    );

    // Check game over
    if (
      !GameLogic.isValidPosition(clearedBoard, nextPiece, nextPiece.position)
    ) {
      // Game over
      await recordDecision("game_over", "natural_end", {
        finalScore: state.gameState.score + scoreGained,
        finalLevel: newLevel,
        finalLines: newTotalLines,
        gameTime: Date.now() - state.gameState.gameStartTime,
      });

      dispatch({ type: "GAME_OVER" });
      await endGame("game_over");
      return;
    }

    // Record decision point for significant events
    if (linesCleared > 0) {
      await recordDecision("line_clear", `cleared_${linesCleared}_lines`, {
        linesCleared,
        scoreGained,
        currentLevel: newLevel,
        stackHeight: GameLogic.calculateStackHeight(clearedBoard),
        lineType: GameLogic.getLineTypeName(linesCleared),
      });
    }

    // Update game state
    dispatch({
      type: "SET_GAME_STATE",
      payload: {
        board: clearedBoard,
        currentPiece: nextPiece,
        nextPieces: [
          ...state.gameState.nextPieces.slice(1),
          GameLogic.getRandomTetromino(),
        ],
        score: state.gameState.score + scoreGained,
        level: newLevel,
        lines: newTotalLines,
        pieces: state.gameState.pieces + 1,
        dropTime: newDropTime,
        lastDrop: Date.now(),
        canHold: true, // Reset hold ability
      },
    });

    // Update backend
    if (state.gameSessionId) {
      try {
        await apiService.updateGameSession(state.gameSessionId, {
          score: state.gameState.score + scoreGained,
          level: newLevel,
          lines: newTotalLines,
          pieces: state.gameState.pieces + 1,
          status: "active",
        });
      } catch (error) {
        console.error("❌ Failed to update game session:", error);
      }
    }
  }, [
    state.gameState,
    state.gameConfig,
    state.gameSessionId,
    recordDecision,
    endGame,
  ]);

  // Initialize session on mount
  useEffect(() => {
    initializeSession();
  }, [initializeSession]);

  const contextValue: GameContextType = {
    gameState: state.gameState,
    gameConfig: state.gameConfig,
    sessionId: state.sessionId,
    gameSessionId: state.gameSessionId,
    actions: {
      initializeSession,
      loadGameConfig,
      startNewGame,
      pauseGame: () => dispatch({ type: "PAUSE_GAME" }),
      resumeGame: () => dispatch({ type: "RESUME_GAME" }),
      endGame,
      movePiece,
      rotatePiece,
      hardDrop,
      holdPiece,
      updateGameState: (updates) =>
        dispatch({ type: "SET_GAME_STATE", payload: updates }),
      placePieceAndSpawnNew,
    },
    analytics: {
      recordMove,
      recordDecision,
    },
  };

  return (
    <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>
  );
};
