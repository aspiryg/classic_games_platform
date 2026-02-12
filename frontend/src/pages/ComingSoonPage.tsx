// filepath: frontend/src/pages/ComingSoonPage.tsx
import React from "react";
import { Link, useParams } from "react-router-dom";
import { getGameById } from "../data/games";

const ComingSoonPage: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const game = gameId ? getGameById(gameId) : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-10">
        <Link to="/games" className="hover:text-indigo-400 transition-colors">
          Games
        </Link>
        <span>/</span>
        <span className="text-gray-300">{game?.title || "Game"}</span>
      </div>

      <div className="text-center">
        {/* Game icon */}
        <div className="text-7xl mb-6">{game?.icon || "🎮"}</div>

        <h1 className="text-4xl font-bold text-white mb-4">
          {game?.title || "Game"} is Coming Soon
        </h1>

        <p className="text-gray-400 text-lg mb-6 max-w-lg mx-auto leading-relaxed">
          {game?.description ||
            "This game is currently in development and will be available soon."}
        </p>

        {/* Research focus */}
        {game?.researchFocus && (
          <div className="card-glow p-6 text-left mb-8 max-w-lg mx-auto">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
              Planned Research Focus
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {game.researchFocus}
            </p>
          </div>
        )}

        {/* Tags */}
        {game?.tags && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {game.tags.map((tag) => (
              <span key={tag} className="badge-blue">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Status progress */}
        <div className="max-w-xs mx-auto mb-10">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Design</span>
            <span>Development</span>
            <span>Testing</span>
            <span>Launch</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full w-1/4 transition-all duration-1000"></div>
          </div>
          <p className="text-gray-600 text-xs mt-2">In the design phase</p>
        </div>

        {/* Back to games */}
        <Link to="/games" className="btn-primary px-8 py-3">
          ← Back to Games Library
        </Link>
      </div>
    </div>
  );
};

export default ComingSoonPage;
