import React from "react";
import { useGame } from "../../contexts/GameContext";
import { TETROMINOS, type TetrominoType } from "../../types/gameTypes";

const NextPieces: React.FC = () => {
  const { gameState, gameConfig } = useGame();

  if (!gameConfig?.showNextPieces || gameConfig.showNextPieces === 0)
    return null;

  const renderMiniPiece = (pieceType: TetrominoType, index: number) => {
    const tetromino = TETROMINOS[pieceType];
    const isFirst = index === 0;

    return (
      <div
        key={`next-${index}`}
        className={`border rounded p-3 transition-all ${
          isFirst
            ? "border-blue-400 bg-blue-900 bg-opacity-20 shadow-lg"
            : "border-gray-600 bg-gray-800 hover:bg-gray-750"
        }`}
      >
        <div className="text-xs text-gray-400 mb-2 text-center font-bold">
          {isFirst ? "NEXT" : `+${index}`}
        </div>
        <div
          className="grid gap-0 mx-auto"
          style={{
            gridTemplateColumns: `repeat(${tetromino.shape[0].length}, 1fr)`,
            gridTemplateRows: `repeat(${tetromino.shape.length}, 1fr)`,
            width: `${tetromino.shape[0].length * 16}px`,
            height: `${tetromino.shape.length * 16}px`,
          }}
        >
          {tetromino.shape.map((row, y) =>
            row.map((cell, x) => (
              <div
                key={`${y}-${x}`}
                className={`w-4 h-4 border border-gray-600 ${
                  cell ? getColorClass(tetromino.color) : "bg-transparent"
                }`}
                style={{ borderWidth: "1px" }}
              />
            ))
          )}
        </div>
      </div>
    );
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case "tetris-cyan":
        return "bg-cyan-500 border-cyan-300";
      case "tetris-blue":
        return "bg-blue-500 border-blue-300";
      case "tetris-orange":
        return "bg-orange-500 border-orange-300";
      case "tetris-yellow":
        return "bg-yellow-500 border-yellow-300";
      case "tetris-green":
        return "bg-green-500 border-green-300";
      case "tetris-purple":
        return "bg-purple-500 border-purple-300";
      case "tetris-red":
        return "bg-red-500 border-red-300";
      default:
        return "bg-gray-500 border-gray-300";
    }
  };

  const nextPiecesToShow = gameState.nextPieces.slice(
    0,
    gameConfig.showNextPieces
  );

  return (
    <div className="game-panel">
      <h3 className="text-lg font-bold mb-3 text-center text-blue-300">
        Next Pieces
      </h3>
      <div className="space-y-3">
        {nextPiecesToShow.map((piece, index) => renderMiniPiece(piece, index))}
      </div>

      {/* Show piece count indicator */}
      <div className="text-xs text-gray-500 text-center mt-3">
        Showing {nextPiecesToShow.length} of {gameConfig.showNextPieces}
      </div>
    </div>
  );
};

export default NextPieces;
