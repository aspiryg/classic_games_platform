# Arcade Research Lab

A research platform built around classic arcade games, designed to study how people make decisions, take risks, and adapt their behavior during gameplay. The project is a collaboration between Queen's University's Department of Economics and the Computer Programming and Analysis program at St. Lawrence College.

The idea is straightforward: people play games like Tetris and Minesweeper, and in the background the platform collects anonymous behavioral data -- things like how quickly someone makes decisions, whether they play aggressively or cautiously, how they respond to pressure, and how their strategies evolve over time. No accounts, no personal information, just gameplay patterns.

## What the platform studies

- How reward structures and difficulty settings affect risk-taking
- Decision-making quality under time pressure
- Learning curves across different game configurations
- What makes players stick with a game versus abandon it
- Behavioral shifts as players gain experience

## Project structure

The project is split into a backend API and a React frontend.

```
tetris-game/
  index.js              # Express server entry point
  backend/
    config/             # Database connection
    controllers/        # Route handlers for sessions, games, configs, stats
    middlewares/        # Request validation
    models/             # Mongoose schemas (Session, GameSession, GameConfig, PlayerStats)
    routes/             # API route definitions
    utils/              # Seed scripts for default game configurations
  frontend/
    src/
      components/       # UI components (game boards, layout, panels, cards)
      contexts/         # React context for game state management
      hooks/            # Custom hooks (game loop, keyboard controls)
      pages/            # Route pages (landing, games hub, about, game pages)
      services/         # API client (Axios)
      types/            # TypeScript type definitions
      utils/            # Game logic (board operations, scoring, collision detection)
      data/             # Game catalog data
```

## Tech stack

**Backend:** Node.js, Express 5, MongoDB with Mongoose, express-validator

**Frontend:** React 19, TypeScript, Vite, Tailwind CSS, React Router

## Getting started

You need Node.js and a running MongoDB instance (local or Atlas).

**1. Backend**

```bash
# From the project root
npm install

# Create a .env file with your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/arcade-research
# PORT=3000

# Seed default game configurations
npm run seed

# Start the backend server
npm run dev
```

The API runs on port 3000 by default.

**2. Frontend**

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on port 3001 and proxies API requests to the backend.

## Current status

- Tetris is fully playable with configurable difficulty, speed, and reward structures
- Minesweeper is implemented with multiple difficulty presets and full gameplay tracking
- The platform shell is complete: landing page, games hub, about page, routing
- Backend API handles anonymous sessions, game data recording, and research data aggregation
- Snake, Battleship, Pac-Man, and 2048 are planned but not yet built

## Author

Ahmad Spierij -- St. Lawrence College, Computer Programming and Analysis
