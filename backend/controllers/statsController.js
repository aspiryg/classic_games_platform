import { PlayerStats } from "../models/PlayerStats.js";
import { GameSession } from "../models/GameSession.js";

// Get player statistics
export const getPlayerStats = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const stats = await PlayerStats.findOne({ sessionId }).populate(
      "sessionId",
      "anonId meta.sessionStart"
    );
    if (!stats) {
      return res.status(404).json({
        success: false,
        message: "Player statistics not found",
      });
    }

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("Get player stats error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve player statistics",
      error: error.message,
    });
  }
};

// Get aggregated research data
export const getResearchData = async (req, res) => {
  try {
    const { configId, researchGroup, startDate, endDate } = req.query;

    const matchConditions = {};
    if (configId) matchConditions.configId = configId;
    if (startDate || endDate) {
      matchConditions.gameStart = {};
      if (startDate) matchConditions.gameStart.$gte = new Date(startDate);
      if (endDate) matchConditions.gameStart.$lte = new Date(endDate);
    }

    const pipeline = [
      { $match: matchConditions },
      {
        $group: {
          _id: "$configId",
          totalGames: { $sum: 1 },
          avgScore: { $avg: "$score" },
          avgGameTime: { $avg: "$totalTime" },
          avgLevel: { $avg: "$level" },
          completionRate: {
            $avg: {
              $cond: [{ $eq: ["$endReason", "game_over"] }, 1, 0],
            },
          },
          avgRiskTolerance: { $avg: "$riskTolerance.averageRiskScore" },
          quitRate: {
            $avg: {
              $cond: [{ $eq: ["$endReason", "quit"] }, 1, 0],
            },
          },
        },
      },
    ];

    const results = await GameSession.aggregate(pipeline);

    res.json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.error("Get research data error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve research data",
      error: error.message,
    });
  }
};

// Get decision analysis data
export const getDecisionAnalysis = async (req, res) => {
  try {
    const { configId, situation } = req.query;

    const matchConditions = {};
    if (configId) matchConditions.configId = configId;

    const pipeline = [
      { $match: matchConditions },
      { $unwind: "$decisionPoints" },
      {
        $match: situation ? { "decisionPoints.situation": situation } : {},
      },
      {
        $group: {
          _id: {
            situation: "$decisionPoints.situation",
            choice: "$decisionPoints.choice",
          },
          count: { $sum: 1 },
          avgScore: { $avg: "$decisionPoints.context.currentScore" },
          avgLevel: { $avg: "$decisionPoints.context.currentLevel" },
        },
      },
      {
        $group: {
          _id: "$_id.situation",
          choices: {
            $push: {
              choice: "$_id.choice",
              count: "$count",
              avgScore: "$avgScore",
              avgLevel: "$avgLevel",
            },
          },
          totalDecisions: { $sum: "$count" },
        },
      },
    ];

    const results = await GameSession.aggregate(pipeline);

    res.json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.error("Get decision analysis error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve decision analysis",
      error: error.message,
    });
  }
};

// Get learning curve data
export const getLearningCurve = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const stats = await PlayerStats.findOne({ sessionId });
    if (!stats) {
      return res.status(404).json({
        success: false,
        message: "Player statistics not found",
      });
    }

    const learningData = {
      totalGames: stats.improvement.gamesPlayed,
      learningRate: stats.improvement.learningRate,
      skillProgression: stats.improvement.skillProgression,
      trend: calculateTrend(stats.improvement.skillProgression),
    };

    res.json({
      success: true,
      data: learningData,
    });
  } catch (error) {
    console.error("Get learning curve error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve learning curve data",
      error: error.message,
    });
  }
};

// Helper function to calculate learning trend
const calculateTrend = (progression) => {
  if (progression.length < 2) return "insufficient_data";

  const recent = progression.slice(-5); // Last 5 games
  const early = progression.slice(0, 5); // First 5 games

  const recentAvg =
    recent.reduce((sum, game) => sum + game.score, 0) / recent.length;
  const earlyAvg =
    early.reduce((sum, game) => sum + game.score, 0) / early.length;

  const improvement = ((recentAvg - earlyAvg) / earlyAvg) * 100;

  if (improvement > 20) return "strong_improvement";
  if (improvement > 5) return "moderate_improvement";
  if (improvement > -5) return "stable";
  return "declining";
};
