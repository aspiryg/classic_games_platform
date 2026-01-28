import React from "react";
import { useGame } from "../../contexts/GameContext";
import { TETROMINOS } from "../../types/gameTypes";

const HoldPiece: React.FC = () => {
  const { gameState, gameConfig, actions } = useGame();

  if (!gameConfig?.showHoldPiece) return null;

  const renderHoldPiece = () => {
    if (!gameState.holdPiece) {
      return (
        <div className="border-2 border-dashed border-gray-600 rounded p-4 h-20 flex items-center justify-center">
          <div className="text-gray-500 text-sm text-center">
            <div>Empty</div>
            <div className="text-xs mt-1">Press C to hold</div>
          </div>
        </div>
      );
    }

    const tetromino = TETROMINOS[gameState.holdPiece];

    return (
      <div
        className={`border rounded p-3 ${
          gameState.canHold
            ? "border-gray-600 bg-gray-800"
            : "border-gray-700 bg-gray-900 opacity-50"
        }`}
      >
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

  const handleHoldClick = async () => {
    if (gameState.canHold && gameState.gameStatus === "playing") {
      await actions.holdPiece();
    }
  };

  return (
    <div className="game-panel">
      <h3 className="text-lg font-bold mb-3 text-center text-purple-300">
        HOLD
      </h3>
      {renderHoldPiece()}

      <button
        onClick={handleHoldClick}
        className={`w-full mt-3 text-xs py-2 rounded transition-colors ${
          gameState.canHold && gameState.gameStatus === "playing"
            ? "btn-secondary hover:bg-purple-600"
            : "bg-gray-700 text-gray-500 cursor-not-allowed"
        }`}
        disabled={!gameState.canHold || gameState.gameStatus !== "playing"}
      >
        {gameState.canHold ? "Hold (C)" : "Used"}
      </button>

      {/* Hold status indicator */}
      <div className="text-xs text-center mt-2">
        {gameState.canHold ? (
          <span className="text-green-400">✓ Available</span>
        ) : (
          <span className="text-orange-400">⚠ Used this turn</span>
        )}
      </div>
    </div>
  );
};

export default HoldPiece;
