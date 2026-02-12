import React from "react";
import { MinesweeperProvider } from "../../contexts/MinesweeperContext";
import MinesweeperBoard from "./MinesweeperBoard";
import MinesweeperControls from "./MinesweeperControls";

const MinesweeperContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-950/30 to-gray-900 p-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-white mb-2">
            <span className="text-emerald-400">Minesweeper</span> Research Game
          </h1>
          <p className="text-gray-400">
            Risk assessment and probability estimation through gameplay
          </p>
        </div>

        {/* Game layout */}
        <div className="flex flex-col lg:flex-row items-start justify-center gap-6 max-w-7xl mx-auto">
          {/* Controls - left on desktop, top on mobile */}
          <div className="w-full lg:w-64 shrink-0 order-2 lg:order-1">
            <MinesweeperControls />
          </div>

          {/* Board - center */}
          <div className="flex justify-center order-1 lg:order-2 overflow-x-auto max-w-full">
            <MinesweeperBoard />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>
            Right-click to flag suspected mines. Data is collected anonymously
            for research purposes.
          </p>
        </div>
      </div>
    </div>
  );
};

const Minesweeper: React.FC = () => {
  return (
    <MinesweeperProvider>
      <MinesweeperContent />
    </MinesweeperProvider>
  );
};

export default Minesweeper;
