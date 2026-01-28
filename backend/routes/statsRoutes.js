import express from "express";
import {
  getPlayerStats,
  getResearchData,
  getDecisionAnalysis,
  getLearningCurve,
} from "../controllers/statsController.js";
import {
  validateMongoId,
  validatePagination,
} from "../middlewares/validation.js";
import { query } from "express-validator";

const router = express.Router();

// GET /api/stats/player/:sessionId - Get player statistics
router.get("/player/:sessionId", validateMongoId, getPlayerStats);

// GET /api/stats/learning/:sessionId - Get learning curve data
router.get("/learning/:sessionId", validateMongoId, getLearningCurve);

// GET /api/stats/research - Get aggregated research data
router.get(
  "/research",
  [
    query("configId").optional().isString(),
    query("researchGroup").optional().isString(),
    query("startDate").optional().isISO8601(),
    query("endDate").optional().isISO8601(),
  ],
  getResearchData
);

// GET /api/stats/decisions - Get decision analysis
router.get(
  "/decisions",
  [
    query("configId").optional().isString(),
    query("situation").optional().isString(),
  ],
  getDecisionAnalysis
);

export default router;
