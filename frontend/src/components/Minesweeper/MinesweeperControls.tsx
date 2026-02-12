import React from "react";
import { useMinesweeper } from "../../contexts/MinesweeperContext";
import { DIFFICULTY_PRESETS } from "../../types/minesweeperTypes";
import type { Difficulty } from "../../types/minesweeperTypes";

const MinesweeperControls: React.FC = () => {
  const { state, newGame } = useMinesweeper();

  const difficulties = Object.entries(DIFFICULTY_PRESETS) as [
    Exclude<Difficulty, "custom">,
    (typeof DIFFICULTY_PRESETS)[keyof typeof DIFFICULTY_PRESETS]
  ][];

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const gameOver = state.status === "won" || state.status === "lost";

  return (
    <div className="space-y-4">
      {/* Status bar */}
      <div className="game-panel">
        <div className="flex items-center justify-between mb-3">
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-amber-400 leading-none">
              {state.minesRemaining}
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">
              Mines
            </div>
          </div>

          <button
            onClick={() => newGame(state.difficulty)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold transition-all ${
              state.status === "won"
                ? "bg-emerald-500/20 border border-emerald-500/30"
                : state.status === "lost"
                  ? "bg-red-500/20 border border-red-500/30"
                  : "bg-gray-700/60 border border-gray-600/40 hover:bg-gray-600/60"
            }`}
            title="New game"
          >
            {state.status === "won"
              ? "W"
              : state.status === "lost"
                ? "X"
                : "?"}
          </button>

          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-blue-400 leading-none">
              {formatTime(state.elapsedTime)}
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">
              Time
            </div>
          </div>
        </div>

        {/* Game over message */}
        {gameOver && (
          <div
            className={`text-center py-2 rounded-lg text-sm font-semibold ${
              state.status === "won"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                : "bg-red-500/10 text-red-400 border border-red-500/20"
            }`}
          >
            {state.status === "won"
              ? "Board cleared!"
              : "Hit a mine."}
            <button
              onClick={() => newGame(state.difficulty)}
              className="ml-3 underline underline-offset-2 hover:no-underline"
            >
              Play again
            </button>
          </div>
        )}
      </div>

      {/* Difficulty selector */}
      <div className="game-panel">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          Difficulty
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {difficulties.map(([key, preset]) => (
            <button
              key={key}
              onClick={() => newGame(key)}
              className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors ${
                state.difficulty === key
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                  : "bg-gray-700/40 text-gray-400 border border-gray-700/30 hover:text-white hover:bg-gray-700/60"
              }`}
            >
              <div>{preset.label}</div>
              <div className="text-[10px] text-gray-500 mt-0.5">
                {preset.rows}x{preset.cols} / {preset.mines}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stats panel */}
      <div className="game-panel">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          Session Stats
        </div>
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Clicks</span>
            <span className="text-white font-mono">{state.stats.clicks}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Cells revealed</span>
            <span className="text-white font-mono">
              {state.stats.revealedCount}
              <span className="text-gray-600">
                /{state.stats.totalSafeCells || "–"}
              </span>
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Flags placed</span>
            <span className="text-white font-mono">{state.stats.flaggedCount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Risky clicks</span>
            <span className="text-white font-mono">{state.stats.riskyClicks}</span>
          </div>
          {state.stats.averageDecisionTime > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-400">Avg. decision</span>
              <span className="text-white font-mono">
                {(state.stats.averageDecisionTime / 1000).toFixed(1)}s
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Controls help */}
      <div className="game-panel">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          Controls
        </div>
        <div className="space-y-1 text-xs text-gray-400">
          <div>
            <span className="text-gray-300 font-medium">Left click</span> — Reveal cell
          </div>
          <div>
            <span className="text-gray-300 font-medium">Right click</span> — Toggle flag
          </div>
          <div>
            <span className="text-gray-300 font-medium">Click number</span> — Chord
            (auto-reveal if flags match)
          </div>
        </div>
      </div>
    </div>
  );
};

export default MinesweeperControls;
