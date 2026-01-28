import express from "express";
import {
  createSession,
  getSession,
  updateSession,
  getActiveSessions,
} from "../controllers/sessionController.js";
import {
  validateCreateSession,
  validateMongoId,
  validatePagination,
} from "../middlewares/validation.js";

const router = express.Router();

// POST /api/sessions - Create a new session
router.post("/", validateCreateSession, createSession);

// GET /api/sessions/active - Get active sessions (admin endpoint)
router.get("/active", validatePagination, getActiveSessions);

// GET /api/sessions/:id - Get specific session
router.get("/:id", validateMongoId, getSession);

// PUT /api/sessions/:id - Update session
router.put("/:id", validateMongoId, updateSession);

export default router;
