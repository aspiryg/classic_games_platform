// filepath: frontend/src/components/GameCard/GameCard.tsx
import React from "react";
import { Link } from "react-router-dom";

export interface GameInfo {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;         // gradient from color
  colorTo: string;       // gradient to color
  href: string;
  status: "available" | "coming_soon" | "beta";
  tags: string[];
  researchFocus: string;
}

interface GameCardProps {
  game: GameInfo;
}

const statusConfig = {
  available: {
    label: "Play Now",
    badge: "badge-green",
    canClick: true,
  },
  beta: {
    label: "Beta",
    badge: "badge-yellow",
    canClick: true,
  },
  coming_soon: {
    label: "Coming Soon",
    badge: "badge-gray",
    canClick: false,
  },
};

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const status = statusConfig[game.status];

  const content = (
    <div className={`card-glow group h-full ${!status.canClick ? "opacity-60 cursor-default" : "cursor-pointer"}`}>
      {/* Gradient accent top */}
      <div
        className={`h-1 w-full`}
        style={{
          background: `linear-gradient(to right, ${game.color}, ${game.colorTo})`,
        }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${game.color}22, ${game.colorTo}22)`,
              border: `1px solid ${game.color}33`,
            }}
          >
            {game.icon}
          </div>
          <span className={status.badge}>{status.label}</span>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
          {game.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {game.description}
        </p>

        {/* Research focus */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1.5">
            Research Focus
          </div>
          <p className="text-gray-300 text-sm">{game.researchFocus}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {game.tags.map((tag) => (
            <span key={tag} className="badge-blue text-[10px]">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Play button area */}
      {status.canClick && (
        <div className="px-6 pb-6 pt-0">
          <div className="flex items-center justify-between text-sm">
            <span className="text-indigo-400 font-medium group-hover:text-indigo-300 transition-colors">
              Play Now &rarr;
            </span>
          </div>
        </div>
      )}
    </div>
  );

  if (!status.canClick) {
    return content;
  }

  return <Link to={game.href}>{content}</Link>;
};

export default GameCard;
