import React from "react";
import { useGame } from "../../contexts/GameContext";

const GameControls: React.FC = () => {
  const { gameState, actions, analytics } = useGame();

  const handleStartGame = async () => {
    await actions.startNewGame();
    await analytics.recordDecision("game_start", "start_new_game", {
      previousScore: gameState.score,
      previousLevel: gameState.level,
      timestamp: Date.now(),
    });
  };

  const handlePauseResume = async () => {
    if (gameState.gameStatus === "playing") {
      actions.pauseGame();
      await analytics.recordDecision("game_pause", "pause_game", {
        currentScore: gameState.score,
        currentLevel: gameState.level,
        playTime: gameState.gameStartTime
          ? Date.now() - gameState.gameStartTime
          : 0,
      });
    } else if (gameState.gameStatus === "paused") {
      actions.resumeGame();
      await analytics.recordDecision("game_resume", "resume_game", {
        currentScore: gameState.score,
        currentLevel: gameState.level,
      });
    }
  };

  const handleEndGame = async () => {
    const shouldQuit = window.confirm(
      "Are you sure you want to quit this game? Your progress will be lost."
    );
    if (shouldQuit) {
      await analytics.recordDecision("game_quit", "quit_voluntary", {
        currentScore: gameState.score,
        currentLevel: gameState.level,
        gameTime: gameState.gameStartTime
          ? Date.now() - gameState.gameStartTime
          : 0,
        pieces: gameState.pieces,
        lines: gameState.lines,
      });
      await actions.endGame("quit");
    }
  };

  const getStatusText = () => {
    switch (gameState.gameStatus) {
      case "not_started":
        return "Ready to start!";
      case "playing":
        return "Game in progress";
      case "paused":
        return "Game paused";
      case "game_over":
        return "Game finished";
      default:
        return "Unknown status";
    }
  };

  return (
    <div className="game-panel">
      <h3 className="text-lg font-bold mb-4 text-center text-red-300">
        Game Controls
      </h3>

      {/* Status indicator */}
      <div className="text-center mb-4 p-2 bg-gray-900 rounded">
        <div className="text-xs text-gray-400">STATUS</div>
        <div
          className={`text-sm font-bold ${
            gameState.gameStatus === "playing"
              ? "text-green-400"
              : gameState.gameStatus === "paused"
              ? "text-yellow-400"
              : gameState.gameStatus === "game_over"
              ? "text-red-400"
              : "text-blue-400"
          }`}
        >
          {getStatusText()}
        </div>
      </div>

      <div className="space-y-3">
        {/* Primary game controls */}
        {gameState.gameStatus === "not_started" && (
          <button
            onClick={handleStartGame}
            className="btn-primary w-full text-lg py-3 font-bold"
            disabled={!gameState.board.length}
          >
            🎮 Start Game
          </button>
        )}

        {gameState.gameStatus === "playing" && (
          <>
            <button
              onClick={handlePauseResume}
              className="btn-secondary w-full"
            >
              ⏸️ Pause Game
            </button>
            <button onClick={handleEndGame} className="btn-danger w-full">
              ❌ Quit Game
            </button>
          </>
        )}

        {gameState.gameStatus === "paused" && (
          <>
            <button
              onClick={handlePauseResume}
              className="btn-primary w-full text-lg py-3"
            >
              ▶️ Resume Game
            </button>
            <button onClick={handleEndGame} className="btn-danger w-full">
              ❌ Quit Game
            </button>
          </>
        )}

        {gameState.gameStatus === "game_over" && (
          <button
            onClick={handleStartGame}
            className="btn-primary w-full text-lg py-3 font-bold"
          >
            🔄 Play Again
          </button>
        )}

        {/* Keyboard shortcuts info */}
        <div className="text-xs text-gray-400 space-y-1 pt-4 border-t border-gray-600">
          <div className="font-bold text-gray-300 mb-2">Keyboard Controls:</div>
          <div className="grid grid-cols-2 gap-1">
            <div>← → : Move</div>
            <div>↓ : Soft Drop</div>
            <div>Space : Hard Drop</div>
            <div>↑ / Z : Rotate</div>
            <div>C : Hold Piece</div>
            <div>P / ESC : Pause</div>
          </div>
        </div>

        {/* Quick tips */}
        <div className="text-xs text-gray-500 pt-2 border-t border-gray-700">
          <div className="font-bold text-gray-400 mb-1">💡 Tips:</div>
          <div>• Use hard drop for quick placement</div>
          <div>• Hold pieces strategically</div>
          <div>• Plan ahead with next pieces</div>
        </div>
      </div>
    </div>
  );
};

export default GameControls;
