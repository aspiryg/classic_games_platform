import React from "react";
import type { Cell } from "../../types/minesweeperTypes";

const NUMBER_COLORS: Record<number, string> = {
  1: "text-blue-400",
  2: "text-green-400",
  3: "text-red-400",
  4: "text-purple-400",
  5: "text-amber-600",
  6: "text-cyan-400",
  7: "text-gray-300",
  8: "text-gray-500",
};

interface Props {
  cell: Cell;
  gameOver: boolean;
  onClick: () => void;
  onRightClick: () => void;
  onMiddleClick: () => void;
}

const MinesweeperCell: React.FC<Props> = React.memo(
  ({ cell, gameOver, onClick, onRightClick, onMiddleClick }) => {
    const handleContextMenu = (e: React.MouseEvent) => {
      e.preventDefault();
      onRightClick();
    };

    const handleMouseDown = (e: React.MouseEvent) => {
      if (e.button === 1) {
        e.preventDefault();
        onMiddleClick();
      }
    };

    let content: React.ReactNode = null;
    let cellClass =
      "w-7 h-7 flex items-center justify-center text-xs font-bold select-none transition-colors duration-75 border ";

    if (cell.state === "revealed") {
      if (cell.isMine) {
        cellClass += "bg-red-900/80 border-red-700/50";
        content = <span className="text-sm">*</span>;
      } else if (cell.adjacentMines > 0) {
        cellClass += `bg-gray-800/90 border-gray-700/30 ${NUMBER_COLORS[cell.adjacentMines] || "text-white"}`;
        content = cell.adjacentMines;
      } else {
        cellClass += "bg-gray-800/60 border-gray-700/20";
      }
    } else if (cell.state === "flagged") {
      cellClass +=
        "bg-gray-700/80 border-gray-600/50 hover:bg-gray-600/80 cursor-pointer";
      if (gameOver && !cell.isMine) {
        // Wrong flag - show it was a mistake
        cellClass =
          "w-7 h-7 flex items-center justify-center text-xs font-bold select-none border bg-red-900/40 border-red-700/40";
        content = <span className="text-red-400 line-through">F</span>;
      } else {
        content = <span className="text-amber-400">F</span>;
      }
    } else {
      // Hidden
      cellClass +=
        "bg-gray-600/80 border-gray-500/40 hover:bg-gray-500/70 cursor-pointer active:bg-gray-700/80";
      if (gameOver && cell.isMine) {
        // Game over, reveal unflagged mines
        cellClass =
          "w-7 h-7 flex items-center justify-center text-xs font-bold select-none border bg-gray-700/60 border-gray-600/40";
        content = <span className="text-gray-400">*</span>;
      }
    }

    return (
      <button
        className={cellClass}
        onClick={onClick}
        onContextMenu={handleContextMenu}
        onMouseDown={handleMouseDown}
        disabled={gameOver && cell.state !== "revealed"}
        aria-label={`Cell ${cell.row},${cell.col}`}
      >
        {content}
      </button>
    );
  }
);

MinesweeperCell.displayName = "MinesweeperCell";

export default MinesweeperCell;
