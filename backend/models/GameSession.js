import mongoose from "mongoose";

const gameSessionSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
    },
    gameId: { type: String, required: true, unique: true },
    configId: { type: String, required: true },

    // Game State
    status: {
      type: String,
      enum: ["active", "paused", "completed", "abandoned"],
      default: "active",
    },

    // Game Results
    score: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    lines: { type: Number, default: 0 },
    pieces: { type: Number, default: 0 },

    // Time Metrics
    gameStart: { type: Date, default: Date.now },
    gameEnd: { type: Date },
    totalTime: { type: Number }, // milliseconds
    activeTime: { type: Number }, // time actually playing (excluding pauses)

    // Performance Metrics
    piecesPerMinute: { type: Number },
    linesPerMinute: { type: Number },
    efficiency: { type: Number }, // lines per piece ratio

    // Behavioral Data for Economics Research
    decisionPoints: [
      {
        timestamp: { type: Date },
        situation: { type: String }, // 'speed_increase', 'difficult_piece', 'high_stack'
        choice: { type: String }, // 'continue', 'quit', 'safe_play', 'risky_play'
        context: {
          currentScore: { type: Number },
          currentLevel: { type: Number },
          stackHeight: { type: Number },
          timeElapsed: { type: Number },
        },
      },
    ],

    // Pause/Resume behavior (indicates stress/break patterns)
    pauseEvents: [
      {
        pauseTime: { type: Date },
        resumeTime: { type: Date },
        duration: { type: Number }, // milliseconds
        gameState: {
          score: { type: Number },
          level: { type: Number },
          stackHeight: { type: Number },
        },
      },
    ],

    // Move History for detailed analysis
    moves: [
      {
        timestamp: { type: Date },
        piece: { type: String },
        action: {
          type: String,
          enum: ["rotate", "move_left", "move_right", "soft_drop", "hard_drop"],
        },
        position: { x: Number, y: Number },
        rotation: { type: Number },
      },
    ],

    // Economic Experiment Data
    riskTolerance: {
      riskyMoves: { type: Number, default: 0 },
      safeMoves: { type: Number, default: 0 },
      averageRiskScore: { type: Number, default: 0 },
    },

    // Final Game State
    endReason: {
      type: String,
      enum: ["game_over", "quit", "time_limit", "target_reached"],
    },
    finalBoard: [{ type: Array }], // board state at game end
  },
  { timestamps: true }
);

// Indexes for performance
gameSessionSchema.index({ sessionId: 1, gameStart: -1 });
gameSessionSchema.index({ configId: 1, gameStart: -1 });
gameSessionSchema.index({ status: 1 });

export const GameSession = mongoose.model("GameSession", gameSessionSchema);
