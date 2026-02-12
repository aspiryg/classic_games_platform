import React from "react";
import { useMinesweeper } from "../../contexts/MinesweeperContext";
import MinesweeperCell from "./MinesweeperCell";

const MinesweeperBoard: React.FC = () => {
  const { state, handleCellClick, handleCellRightClick, handleCellMiddleClick } =
    useMinesweeper();

  const gameOver = state.status === "won" || state.status === "lost";

  return (
    <div
      className="inline-grid gap-0 rounded-lg overflow-hidden border border-gray-700/50 bg-gray-900/50 p-0.5"
      style={{
        gridTemplateColumns: `repeat(${state.config.cols}, 1.75rem)`,
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {state.board.map((row, r) =>
        row.map((cell, c) => (
          <MinesweeperCell
            key={`${r}-${c}`}
            cell={cell}
            gameOver={gameOver}
            onClick={() => handleCellClick(r, c)}
            onRightClick={() => handleCellRightClick(r, c)}
            onMiddleClick={() => handleCellMiddleClick(r, c)}
          />
        ))
      )}
    </div>
  );
};

export default MinesweeperBoard;
