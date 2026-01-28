import express from "express";
import {
  createGameSession,
  updateGameSession,
  endGameSession,
  addMove,
  addDecisionPoint,
  getGameSessions,
} from "../controllers/gameSessionController.js";
import {
  validateCreateGameSession,
  validateUpdateGameSession,
  validateMongoId,
  validatePagination,
} from "../middlewares/validation.js";
import { body } from "express-validator";

const router = express.Router();

// POST /api/games - Create new game session
router.post("/", validateCreateGameSession, createGameSession);

// GET /api/games/session/:sessionId - Get games for a session
router.get(
  "/session/:sessionId",
  [validateMongoId, validatePagination],
  getGameSessions
);

// PUT /api/games/:id - Update game session
router.put(
  "/:id",
  [validateMongoId, validateUpdateGameSession],
  updateGameSession
);

// POST /api/games/:id/end - End game session
router.post(
  "/:id/end",
  [
    validateMongoId,
    body("endReason").isIn([
      "game_over",
      "quit",
      "time_limit",
      "target_reached",
    ]),
    body("finalBoard").optional().isArray(),
  ],
  endGameSession
);

// POST /api/games/:id/moves - Add move to game
router.post(
  "/:id/moves",
  [
    validateMongoId,
    body("piece").isString(),
    body("action").isIn([
      "rotate",
      "move_left",
      "move_right",
      "soft_drop",
      "hard_drop",
    ]),
    body("position.x").isInt(),
    body("position.y").isInt(),
    body("rotation").isInt({ min: 0, max: 3 }),
  ],
  addMove
);

// POST /api/games/:id/decisions - Add decision point
router.post(
  "/:id/decisions",
  [
    validateMongoId,
    body("situation").isString(),
    body("choice").isString(),
    body("context").isObject(),
  ],
  addDecisionPoint
);

export default router;
