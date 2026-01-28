import React from "react";
import { GameProvider } from "../../contexts/GameContext";
import { useKeyboardControls } from "../../hooks/useKeyboardControls";
import { useGameLoop } from "../../hooks/useGameLoop";
import GameBoard from "../GameBoard/GameBoard";
import NextPieces from "../GamePanels/NextPieces";
import HoldPiece from "../GamePanels/HoldPiece";
import ScorePanel from "../GamePanels/ScorePanel";
import GameControls from "../Controls/GameControls";
import ConfigSelector from "../ConfigSelector/ConfigSelector";

const GameContent: React.FC = () => {
  // Initialize game hooks
  useKeyboardControls();
  useGameLoop();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 p-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-white mb-2">
            🎮 <span className="text-blue-400">Tetris</span> Research Game
          </h1>
          <p className="text-gray-400">
            Risk-taking and decision-making analysis through gameplay
          </p>
        </div>

        {/* Game Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-7xl mx-auto">
          {/* Left Panel - Config & Controls */}
          <div className="lg:col-span-3 space-y-4">
            <ConfigSelector />
            <GameControls />
          </div>

          {/* Center - Game Board */}
          <div className="lg:col-span-6 flex justify-center">
            <GameBoard className="w-full max-w-md" />
          </div>

          {/* Right Panel - Game Info */}
          <div className="lg:col-span-3 space-y-4">
            <ScorePanel />
            <HoldPiece />
            <NextPieces />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>
            Use keyboard controls to play. Data is collected for research
            purposes.
          </p>
          <p className="mt-2">
            Session ID:{" "}
            <span className="font-mono text-gray-400">
              {localStorage.getItem("tetris_anon_id")?.slice(0, 8) ||
                "Not initialized"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

const Game: React.FC = () => {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
};

export default Game;
