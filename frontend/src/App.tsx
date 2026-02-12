// filepath: frontend/src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import LandingPage from "./pages/LandingPage";
import GamesHub from "./pages/GamesHub";
import TetrisPage from "./pages/TetrisPage";
import MinesweeperPage from "./pages/MinesweeperPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/games" element={<GamesHub />} />
          <Route path="/games/tetris" element={<TetrisPage />} />
          <Route path="/games/minesweeper" element={<MinesweeperPage />} />
          <Route path="/games/:gameId" element={<ComingSoonPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
