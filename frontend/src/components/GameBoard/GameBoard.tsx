import React from "react";
import { useGame } from "../../contexts/GameContext";
import type { Piece } from "../../types/gameTypes";
import * as GameLogic from "../../utils/gameLogic";
import Cell from "./Cell";

interface GameBoardProps {
  className?: string;
}

const GameBoard: React.FC<GameBoardProps> = ({ className = "" }) => {
  const { gameState, gameConfig } = useGame();

  if (!gameState.board.length || !gameConfig) {
    return (
      <div className={`game-panel ${className}`}>
        <div className="flex items-center justify-center h-96">
          <div className="text-center text-gray-400">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
            Loading game board...
          </div>
        </div>
      </div>
    );
  }

  // Create display board with current piece and ghost piece
  const getDisplayBoard = () => {
    let displayBoard = gameState.board.map((row) => [...row]);

    // Add ghost piece if enabled and there's a current piece
    if (gameConfig.showGhost && gameState.currentPiece) {
      const ghostPiece = GameLogic.getGhostPiece(
        gameState.board,
        gameState.currentPiece
      );
      addPieceToBoard(displayBoard, ghostPiece, "ghost");
    }

    // Add current piece
    if (gameState.currentPiece) {
      addPieceToBoard(displayBoard, gameState.currentPiece, "current");
    }

    return displayBoard;
  };

  const addPieceToBoard = (
    board: any[][],
    piece: Piece,
    type: "current" | "ghost"
  ) => {
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x] && piece.position.y + y >= 0) {
          const boardY = piece.position.y + y;
          const boardX = piece.position.x + x;

          if (
            boardY < board.length &&
            boardX >= 0 &&
            boardX < board[0].length
          ) {
            if (type === "ghost" && !board[boardY][boardX]) {
              board[boardY][boardX] = "ghost";
            } else if (type === "current") {
              board[boardY][boardX] = piece.color;
            }
          }
        }
      }
    }
  };

  const displayBoard = getDisplayBoard();

  return (
    <div className={`game-panel relative ${className}`}>
      <div
        className="grid gap-0 border-2 border-gray-600 bg-black p-2 mx-auto"
        style={{
          gridTemplateColumns: `repeat(${gameConfig.boardWidth}, 1fr)`,
          gridTemplateRows: `repeat(${gameConfig.boardHeight}, 1fr)`,
          maxWidth: `${gameConfig.boardWidth * 24}px`,
          maxHeight: `${gameConfig.boardHeight * 24}px`,
        }}
      >
        {displayBoard.map((row, y) =>
          row.map((cell, x) => (
            <Cell
              key={`${y}-${x}`}
              value={cell}
              isGhost={cell === "ghost"}
              position={{ x, y }}
            />
          ))
        )}
      </div>

      {/* Game status overlay */}
      {gameState.gameStatus !== "playing" && (
        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center rounded-lg">
          <div className="text-center">
            {gameState.gameStatus === "paused" && (
              <>
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  ⏸️ PAUSED
                </div>
                <div className="text-sm text-gray-300">
                  Press P or ESC to resume
                </div>
              </>
            )}
            {gameState.gameStatus === "game_over" && (
              <>
                <div className="text-3xl font-bold text-red-400 mb-2">
                  💀 GAME OVER
                </div>
                <div className="text-sm text-gray-300">
                  Final Score: {gameState.score.toLocaleString()}
                </div>
                <div className="text-sm text-gray-300">
                  Level: {gameState.level}
                </div>
              </>
            )}
            {gameState.gameStatus === "not_started" && (
              <>
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  🎮 TETRIS
                </div>
                <div className="text-sm text-gray-300">
                  Select a configuration and press Start!
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Level indicator for visual feedback */}
      {gameState.level > 1 && gameState.gameStatus === "playing" && (
        <div className="absolute top-2 right-2 bg-blue-900 bg-opacity-75 px-2 py-1 rounded text-xs">
          Level {gameState.level}
        </div>
      )}
    </div>
  );
};

export default GameBoard;
