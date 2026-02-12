// filepath: frontend/src/pages/GamesHub.tsx
import React, { useState } from "react";
import GameCard from "../components/GameCard/GameCard";
import { GAMES, getAvailableGames, getComingSoonGames } from "../data/games";

type FilterType = "all" | "available" | "coming_soon";

const GamesHub: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGames = GAMES.filter((game) => {
    // Filter by status
    if (filter === "available" && game.status !== "available" && game.status !== "beta") return false;
    if (filter === "coming_soon" && game.status !== "coming_soon") return false;

    // Filter by search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        game.title.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q) ||
        game.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        game.researchFocus.toLowerCase().includes(q)
      );
    }

    return true;
  });

  const availableCount = getAvailableGames().length;
  const comingSoonCount = getComingSoonGames().length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">Games Library</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Each game is designed to surface different aspects of decision-making
          and behavioral economics. Select a game to start playing and
          contributing to research.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        {/* Filter tabs */}
        <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg p-1 border border-gray-700/50">
          {[
            { key: "all" as FilterType, label: "All Games", count: GAMES.length },
            { key: "available" as FilterType, label: "Available", count: availableCount },
            { key: "coming_soon" as FilterType, label: "Coming Soon", count: comingSoonCount },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === tab.key
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                  : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              {tab.label}
              <span className="ml-1.5 text-xs opacity-60">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-700/50 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-colors"
          />
        </div>
      </div>

      {/* Research context banner */}
      <div className="mb-8 p-4 bg-indigo-500/5 border border-indigo-500/15 rounded-xl">
        <div className="flex items-start gap-3">
          <div className="text-2xl">🔬</div>
          <div>
            <h3 className="text-indigo-300 font-semibold text-sm mb-1">
              About Game Configurations
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Each game can be played under different configurations — varying
              speed, difficulty, scoring rules, and reward structures. These
              configurations are the core of our research: by comparing how
              players behave under different conditions, we can study
              decision-making patterns, risk tolerance, and the economics of
              play.
            </p>
          </div>
        </div>
      </div>

      {/* Games grid */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-4xl mb-4">🎮</div>
          <h3 className="text-white font-semibold text-lg mb-2">
            No Games Found
          </h3>
          <p className="text-gray-500 text-sm">
            Try a different search term or filter.
          </p>
          <button
            onClick={() => {
              setFilter("all");
              setSearchQuery("");
            }}
            className="btn-ghost mt-4"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Stats bar */}
      <div className="mt-16 p-6 bg-gray-800/30 border border-gray-700/30 rounded-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-white">{GAMES.length}</div>
            <div className="text-gray-500 text-sm">Total Games</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-400">{availableCount}</div>
            <div className="text-gray-500 text-sm">Playable Now</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-amber-400">{comingSoonCount}</div>
            <div className="text-gray-500 text-sm">In Development</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-indigo-400">6+</div>
            <div className="text-gray-500 text-sm">Research Dimensions</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamesHub;
