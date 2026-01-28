import React from "react";
import type { Position } from "../../types/gameTypes";

interface CellProps {
  value: string | null;
  isGhost?: boolean;
  position: Position;
}

const Cell: React.FC<CellProps> = ({ value, isGhost = false, position }) => {
  const getCellClasses = () => {
    let classes = "tetris-cell transition-all duration-100";

    if (value && value !== "ghost") {
      classes += " tetris-cell-filled";

      // Add color classes based on piece type
      switch (value) {
        case "tetris-cyan":
          classes += " bg-cyan-500 border-cyan-300 shadow-cyan-500/50";
          break;
        case "tetris-blue":
          classes += " bg-blue-500 border-blue-300 shadow-blue-500/50";
          break;
        case "tetris-orange":
          classes += " bg-orange-500 border-orange-300 shadow-orange-500/50";
          break;
        case "tetris-yellow":
          classes += " bg-yellow-500 border-yellow-300 shadow-yellow-500/50";
          break;
        case "tetris-green":
          classes += " bg-green-500 border-green-300 shadow-green-500/50";
          break;
        case "tetris-purple":
          classes += " bg-purple-500 border-purple-300 shadow-purple-500/50";
          break;
        case "tetris-red":
          classes += " bg-red-500 border-red-300 shadow-red-500/50";
          break;
        default:
          classes += " bg-gray-500 border-gray-300 shadow-gray-500/50";
      }
      classes += " shadow-sm";
    } else if (isGhost) {
      classes += " tetris-cell-ghost";
    } else {
      classes += " bg-gray-900 border-gray-700";
    }

    return classes;
  };

  return (
    <div
      className={getCellClasses()}
      data-position={`${position.x},${position.y}`}
      data-testid={`cell-${position.x}-${position.y}`}
    />
  );
};

export default Cell;
