import express from "express";
import {
  createGameConfig,
  getGameConfigs,
  getGameConfig,
  updateGameConfig,
  deleteGameConfig,
} from "../controllers/gameConfigController.js";
import { validateCreateGameConfig } from "../middlewares/validation.js";
import { param } from "express-validator";

const router = express.Router();

// POST /api/configs - Create new game configuration
router.post("/", validateCreateGameConfig, createGameConfig);

// GET /api/configs - Get all configurations
router.get("/", getGameConfigs);

// GET /api/configs/:configId - Get specific configuration
router.get(
  "/:configId",
  [param("configId").isString().isLength({ min: 1 })],
  getGameConfig
);

// PUT /api/configs/:configId - Update configuration
router.put(
  "/:configId",
  [param("configId").isString().isLength({ min: 1 })],
  updateGameConfig
);

// DELETE /api/configs/:configId - Delete (deactivate) configuration
router.delete(
  "/:configId",
  [param("configId").isString().isLength({ min: 1 })],
  deleteGameConfig
);

export default router;
