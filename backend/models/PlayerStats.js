import mongoose from "mongoose";

const playerStatsSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
      unique: true,
    },

    // Aggregate Performance
    totalGames: { type: Number, default: 0 },
    totalPlayTime: { type: Number, default: 0 }, // milliseconds
    totalScore: { type: Number, default: 0 },
    totalLines: { type: Number, default: 0 },

    // Best Performances
    highScore: { type: Number, default: 0 },
    maxLevel: { type: Number, default: 1 },
    maxLines: { type: Number, default: 0 },
    longestGame: { type: Number, default: 0 }, // milliseconds

    // Averages
    avgScore: { type: Number, default: 0 },
    avgGameTime: { type: Number, default: 0 },
    avgLinesPerGame: { type: Number, default: 0 },

    // Behavioral Patterns for Research
    preferredConfigs: [
      {
        configId: String,
        playCount: Number,
        avgPerformance: Number,
      },
    ],

    // Risk Profile
    riskProfile: {
      overallRiskTolerance: { type: Number, default: 0.5 }, // 0 = very safe, 1 = very risky
      performanceUnderPressure: { type: Number, default: 0.5 },
      quitRate: { type: Number, default: 0 }, // percentage of games quit vs completed
      preferredGameLength: {
        type: String,
        enum: ["short", "medium", "long"],
        default: "medium",
      },
    },

    // Learning Curve Data
    improvement: {
      gamesPlayed: { type: Number, default: 0 },
      skillProgression: [
        {
          gameNumber: Number,
          score: Number,
          efficiency: Number,
          timestamp: Date,
        },
      ],
      learningRate: { type: Number, default: 0 },
    },

    // Session Patterns
    playingSessions: [
      {
        date: { type: Date },
        gamesPlayed: { type: Number },
        totalTime: { type: Number },
        avgPerformance: { type: Number },
      },
    ],

    lastUpdated: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const PlayerStats = mongoose.model("PlayerStats", playerStatsSchema);
