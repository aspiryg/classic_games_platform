import { useEffect, useCallback } from "react";
import { useGame } from "../contexts/GameContext";
import * as GameLogic from "../utils/gameLogic";

export const useKeyboardControls = () => {
  const { gameState, gameConfig, actions, analytics } = useGame();

  const handleKeyPress = useCallback(
    async (event: KeyboardEvent) => {
      // Handle non-gameplay keys first
      if (event.code === "KeyP" || event.code === "Escape") {
        event.preventDefault();
        if (gameState.gameStatus === "playing") {
          actions.pauseGame();
          await analytics.recordDecision("pause_game", "keyboard_pause", {
            keyPressed: event.code,
          });
        } else if (gameState.gameStatus === "paused") {
          actions.resumeGame();
          await analytics.recordDecision("resume_game", "keyboard_resume", {
            keyPressed: event.code,
          });
        }
        return;
      }

      // Only handle game controls during gameplay
      if (
        !gameState.currentPiece ||
        gameState.gameStatus !== "playing" ||
        !gameConfig
      ) {
        return;
      }

      event.preventDefault();

      switch (event.code) {
        case "ArrowLeft":
        case "KeyA":
          await actions.movePiece("left");
          break;

        case "ArrowRight":
        case "KeyD":
          await actions.movePiece("right");
          break;

        case "ArrowDown":
        case "KeyS":
          await actions.movePiece("down");
          break;

        case "ArrowUp":
        case "KeyW":
        case "KeyZ":
          await actions.rotatePiece();
          break;

        case "Space":
          await actions.hardDrop();
          break;

        case "KeyC":
          if (gameConfig.showHoldPiece) {
            await actions.holdPiece();
          }
          break;

        default:
          return;
      }
    },
    [gameState, gameConfig, actions, analytics]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]);

  return { handleKeyPress };
};
