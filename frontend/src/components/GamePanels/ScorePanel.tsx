import React from "react";
import { useGame } from "../../contexts/GameContext";
import * as GameLogic from "../../utils/gameLogic";

const ScorePanel: React.FC = () => {
  const { gameState, gameConfig } = useGame();

  const calculatePlayTime = () => {
    if (gameState.gameStatus === "not_started" || gameState.gameStartTime === 0)
      return 0;
    return Date.now() - gameState.gameStartTime;
  };

  const getScoreColor = () => {
    if (gameState.score > 100000) return "text-yellow-400";
    if (gameState.score > 50000) return "text-green-400";
    if (gameState.score > 20000) return "text-blue-400";
    if (gameState.score > 5000) return "text-cyan-400";
    return "text-white";
  };

  const getLevelColor = () => {
    if (gameState.level > 20) return "text-red-400";
    if (gameState.level > 15) return "text-orange-400";
    if (gameState.level > 10) return "text-yellow-400";
    if (gameState.level > 5) return "text-green-400";
    return "text-blue-400";
  };

  const getSpeedIndicator = () => {
    const percentage = Math.max(10, 100 - gameState.dropTime / 10);
    return Math.min(percentage, 100);
  };

  const getPPS = () => {
    const playTime = calculatePlayTime();
    if (playTime === 0) return 0;
    return (gameState.pieces / (playTime / 1000) || 0).toFixed(1);
  };

  const getAPM = () => {
    const playTime = calculatePlayTime();
    if (playTime === 0) return 0;
    // Estimate actions as pieces * 4 (rough estimate of moves per piece)
    const estimatedActions = gameState.pieces * 4;
    return (estimatedActions / (playTime / 60000) || 0).toFixed(0);
  };

  return (
    <div className="game-panel">
      <h3 className="text-lg font-bold mb-4 text-center text-green-300">
        Statistics
      </h3>

      <div className="space-y-4">
        {/* Score */}
        <div className="text-center">
          <div className="text-sm text-gray-400">SCORE</div>
          <div className={`text-2xl font-bold ${getScoreColor()}`}>
            {gameState.score.toLocaleString()}
          </div>
        </div>

        {/* Level and Lines */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-xs text-gray-400">LEVEL</div>
            <div className={`text-xl font-bold ${getLevelColor()}`}>
              {gameState.level}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">LINES</div>
            <div className="text-xl font-bold text-green-400">
              {gameState.lines}
            </div>
          </div>
        </div>

        {/* Pieces and Time */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-xs text-gray-400">PIECES</div>
            <div className="text-lg font-bold text-cyan-400">
              {gameState.pieces}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">TIME</div>
            <div className="text-lg font-bold text-purple-400">
              {GameLogic.formatTime(calculatePlayTime())}
            </div>
          </div>
        </div>

        {/* Performance metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-xs text-gray-400">PPS</div>
            <div className="text-sm font-bold text-yellow-400">{getPPS()}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">APM</div>
            <div className="text-sm font-bold text-pink-400">{getAPM()}</div>
          </div>
        </div>

        {/* Speed indicator */}
        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">DROP SPEED</div>
          <div className="text-sm font-bold text-orange-400 mb-1">
            {gameState.dropTime}ms
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-red-500 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${getSpeedIndicator()}%`,
              }}
            />
          </div>
        </div>

        {/* Configuration info */}
        {gameConfig && (
          <div className="text-center pt-3 border-t border-gray-600">
            <div className="text-xs text-gray-400">CONFIG</div>
            <div className="text-sm font-bold text-gray-300 truncate">
              {gameConfig.name}
            </div>
            {gameConfig.researchGroup && (
              <div className="text-xs text-gray-500">
                {gameConfig.researchGroup}
              </div>
            )}
            <div className="text-xs text-gray-500 mt-1">
              Risk: {gameConfig.rewardStructure.riskMultiplier}x
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScorePanel;
