import { useEffect, useCallback, useRef } from "react";
import { useGame } from "../contexts/GameContext";

export const useGameLoop = () => {
  const { gameState, actions } = useGame();
  const gameLoopRef = useRef<number>();
  const lastDropRef = useRef<number>(0);

  const gameLoop = useCallback(() => {
    if (gameState.gameStatus !== "playing") return;

    const now = Date.now();
    const timeSinceLastDrop = now - lastDropRef.current;

    if (timeSinceLastDrop >= gameState.dropTime) {
      actions.movePiece("down");
      lastDropRef.current = now;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState.gameStatus, gameState.dropTime, actions]);

  // Start/stop game loop based on game status
  useEffect(() => {
    if (gameState.gameStatus === "playing") {
      lastDropRef.current = Date.now();
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState.gameStatus, gameLoop]);

  return {
    isRunning: gameState.gameStatus === "playing",
  };
};
