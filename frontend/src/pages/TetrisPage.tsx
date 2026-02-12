// filepath: frontend/src/pages/TetrisPage.tsx
import React from "react";
import { Link } from "react-router-dom";
import Game from "../components/Game/Game";

const TetrisPage: React.FC = () => {
  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/games" className="hover:text-indigo-400 transition-colors">
            Games
          </Link>
          <span>/</span>
          <span className="text-gray-300">Tetris</span>
        </div>
      </div>

      {/* Game Component */}
      <Game />
    </div>
  );
};

export default TetrisPage;
