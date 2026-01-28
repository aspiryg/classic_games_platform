import mongoose from "mongoose";

const gameConfigSchema = new mongoose.Schema(
  {
    configId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String },

    // Game Mechanics
    initialSpeed: { type: Number, default: 1000 }, // milliseconds per drop
    speedIncrease: { type: Number, default: 0.9 }, // multiplier per level
    maxSpeed: { type: Number, default: 50 }, // minimum milliseconds per drop

    // Difficulty Settings
    startingLevel: { type: Number, default: 1 },
    linesPerLevel: { type: Number, default: 10 },

    // Scoring System
    scoring: {
      single: { type: Number, default: 40 },
      double: { type: Number, default: 100 },
      triple: { type: Number, default: 300 },
      tetris: { type: Number, default: 1200 },
      softDrop: { type: Number, default: 1 },
      hardDrop: { type: Number, default: 2 },
    },

    // Board Configuration
    boardWidth: { type: Number, default: 10 },
    boardHeight: { type: Number, default: 20 },

    // Economic Factors for Research
    rewardStructure: {
      type: {
        type: String,
        enum: ["linear", "exponential", "logarithmic"],
        default: "linear",
      },
      baseReward: { type: Number, default: 100 },
      riskMultiplier: { type: Number, default: 1.0 },
    },

    // Uncertainty/Risk Factors
    randomEvents: {
      enabled: { type: Boolean, default: false },
      frequency: { type: Number, default: 0.1 }, // 0.0 to 1.0
      types: [
        { type: String, enum: ["speedBoost", "garbage", "bonus", "freeze"] },
      ],
    },

    // Visual/UX Configuration
    theme: { type: String, default: "classic" },
    showNextPieces: { type: Number, default: 3 },
    showHoldPiece: { type: Boolean, default: true },
    showGhost: { type: Boolean, default: true },

    // Research Parameters
    researchGroup: { type: String }, // for A/B testing
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const GameConfig = mongoose.model("GameConfig", gameConfigSchema);
