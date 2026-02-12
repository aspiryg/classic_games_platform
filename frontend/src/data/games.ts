// filepath: frontend/src/data/games.ts
import type { GameInfo } from "../components/GameCard/GameCard";

export const GAMES: GameInfo[] = [
  {
    id: "tetris",
    title: "Tetris",
    description:
      "The classic block-stacking puzzle game. Arrange falling tetrominoes to clear lines and score points before the stack reaches the top.",
    icon: "🧱",
    color: "#6366f1",
    colorTo: "#8b5cf6",
    href: "/games/tetris",
    status: "available",
    tags: ["Puzzle", "Single Player", "Configurable", "Real-time"],
    researchFocus:
      "Risk vs. reward trade-offs, speed preference, decision-making under pressure, learning curves, and how game configuration affects playing behavior.",
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    description:
      "Uncover the minefield using logic and probability. Clear all safe cells without detonating a mine.",
    icon: "💣",
    color: "#10b981",
    colorTo: "#059669",
    href: "/games/minesweeper",
    status: "coming_soon",
    tags: ["Logic", "Single Player", "Probability", "Turn-based"],
    researchFocus:
      "Risk assessment under uncertainty, probability estimation, cautious vs. aggressive exploration strategies, and information-gathering behavior.",
  },
  {
    id: "snake",
    title: "Snake",
    description:
      "Guide the growing snake to eat food without colliding with walls or itself. How long can you survive?",
    icon: "🐍",
    color: "#22c55e",
    colorTo: "#16a34a",
    href: "/games/snake",
    status: "coming_soon",
    tags: ["Arcade", "Single Player", "Reflexes", "Real-time"],
    researchFocus:
      "Greed vs. survival trade-offs, spatial planning, reaction time under escalating difficulty, and self-imposed risk management.",
  },
  {
    id: "battleship",
    title: "Battleship",
    description:
      "Strategically place your fleet and fire shots to locate and sink your opponent's ships before they sink yours.",
    icon: "🚢",
    color: "#3b82f6",
    colorTo: "#1d4ed8",
    href: "/games/battleship",
    status: "coming_soon",
    tags: ["Strategy", "Multiplayer", "Turn-based", "Deception"],
    researchFocus:
      "Search strategies, Bayesian reasoning, opponent modeling, strategic deception, and cooperation vs. competition dynamics.",
  },
  {
    id: "pacman",
    title: "Pac-Man",
    description:
      "Navigate mazes, eat pellets, and avoid ghosts. Grab power pellets to turn the tables and chase the ghosts!",
    icon: "👾",
    color: "#eab308",
    colorTo: "#ca8a04",
    href: "/games/pacman",
    status: "coming_soon",
    tags: ["Arcade", "Single Player", "Navigation", "Real-time"],
    researchFocus:
      "Path optimization, threat avoidance vs. reward pursuit, real-time decision-making, and how environmental change affects strategy.",
  },
  {
    id: "2048",
    title: "2048",
    description:
      "Slide numbered tiles on a grid to combine them and reach the 2048 tile. A deceptively simple game of planning and patience.",
    icon: "🔢",
    color: "#f97316",
    colorTo: "#ea580c",
    href: "/games/2048",
    status: "coming_soon",
    tags: ["Puzzle", "Single Player", "Strategy", "Turn-based"],
    researchFocus:
      "Long-term vs. short-term planning, pattern recognition, recovery strategies after mistakes, and perseverance.",
  },
];

export const getGameById = (id: string): GameInfo | undefined =>
  GAMES.find((game) => game.id === id);

export const getAvailableGames = (): GameInfo[] =>
  GAMES.filter((game) => game.status === "available" || game.status === "beta");

export const getComingSoonGames = (): GameInfo[] =>
  GAMES.filter((game) => game.status === "coming_soon");
