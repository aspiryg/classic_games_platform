import { body, param, query, validationResult } from "express-validator";

// Handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
};

// Session validation rules
export const validateCreateSession = [
  body("anonId")
    .isString()
    .isLength({ min: 1 })
    .withMessage("Anonymous ID is required"),
  body("meta.ua").optional().isString(),
  body("meta.ip").optional().isIP(),
  handleValidationErrors,
];

// Game session validation rules
export const validateCreateGameSession = [
  body("sessionId").isMongoId().withMessage("Valid session ID required"),
  body("configId")
    .isString()
    .isLength({ min: 1 })
    .withMessage("Config ID is required"),
  body("gameId")
    .isString()
    .isLength({ min: 1 })
    .withMessage("Game ID is required"),
  handleValidationErrors,
];

export const validateUpdateGameSession = [
  body("score").optional().isInt({ min: 0 }),
  body("level").optional().isInt({ min: 1 }),
  body("lines").optional().isInt({ min: 0 }),
  body("pieces").optional().isInt({ min: 0 }),
  body("status")
    .optional()
    .isIn(["active", "paused", "completed", "abandoned"]),
  handleValidationErrors,
];

// Game config validation rules
export const validateCreateGameConfig = [
  body("configId")
    .isString()
    .isLength({ min: 1 })
    .withMessage("Config ID is required"),
  body("name").isString().isLength({ min: 1 }).withMessage("Name is required"),
  body("initialSpeed").optional().isInt({ min: 50, max: 5000 }),
  body("speedIncrease").optional().isFloat({ min: 0.1, max: 1.0 }),
  body("maxSpeed").optional().isInt({ min: 10, max: 1000 }),
  body("boardWidth").optional().isInt({ min: 6, max: 20 }),
  body("boardHeight").optional().isInt({ min: 15, max: 30 }),
  handleValidationErrors,
];

// Common parameter validation
export const validateMongoId = [
  param("id").isMongoId().withMessage("Invalid ID format"),
  handleValidationErrors,
];

export const validatePagination = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),
  handleValidationErrors,
];
