import { GameSession } from "../models/GameSession.js";
import { Session } from "../models/Session.js";
import { GameConfig } from "../models/GameConfig.js";
import { PlayerStats } from "../models/PlayerStats.js";

// Create a new game session
export const createGameSession = async (req, res) => {
  try {
    const { sessionId, configId, gameId } = req.body;

    // Verify session exists
    const session = await Session.findById(sessionId);
    if (!session || !session.isActive) {
      return res.status(404).json({
        success: false,
        message: "Session not found or inactive",
      });
    }

    // Verify config exists
    const config = await GameConfig.findOne({ configId, isActive: true });
    if (!config) {
      return res.status(404).json({
        success: false,
        message: "Game configuration not found",
      });
    }

    const gameSession = new GameSession({
      sessionId,
      configId,
      gameId,
      gameStart: new Date(),
      status: "active",
    });

    await gameSession.save();

    res.status(201).json({
      success: true,
      message: "Game session created successfully",
      data: {
        gameSessionId: gameSession._id,
        gameId: gameSession.gameId,
        config: {
          name: config.name,
          initialSpeed: config.initialSpeed,
          scoring: config.scoring,
        },
      },
    });
  } catch (error) {
    console.error("Create game session error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create game session",
      error: error.message,
    });
  }
};

// Update game session (for real-time updates)
export const updateGameSession = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const gameSession = await GameSession.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!gameSession) {
      return res.status(404).json({
        success: false,
        message: "Game session not found",
      });
    }

    res.json({
      success: true,
      message: "Game session updated successfully",
      data: gameSession,
    });
  } catch (error) {
    console.error("Update game session error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update game session",
      error: error.message,
    });
  }
};

// End game session and update stats
export const endGameSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { endReason, finalBoard } = req.body;

    const gameSession = await GameSession.findById(id);
    if (!gameSession) {
      return res.status(404).json({
        success: false,
        message: "Game session not found",
      });
    }

    // Calculate final metrics
    const gameEnd = new Date();
    const totalTime = gameEnd - gameSession.gameStart;
    const activeTime = gameSession.activeTime || totalTime;

    // Update game session
    gameSession.status = "completed";
    gameSession.gameEnd = gameEnd;
    gameSession.totalTime = totalTime;
    gameSession.activeTime = activeTime;
    gameSession.endReason = endReason;
    gameSession.finalBoard = finalBoard;

    // Calculate performance metrics
    if (activeTime > 0) {
      gameSession.piecesPerMinute = gameSession.pieces / (activeTime / 60000);
      gameSession.linesPerMinute = gameSession.lines / (activeTime / 60000);
    }
    if (gameSession.pieces > 0) {
      gameSession.efficiency = gameSession.lines / gameSession.pieces;
    }

    await gameSession.save();

    // Update player stats
    await updatePlayerStats(gameSession);

    res.json({
      success: true,
      message: "Game session ended successfully",
      data: {
        gameId: gameSession.gameId,
        finalScore: gameSession.score,
        totalTime: totalTime,
        performance: {
          piecesPerMinute: gameSession.piecesPerMinute,
          linesPerMinute: gameSession.linesPerMinute,
          efficiency: gameSession.efficiency,
        },
      },
    });
  } catch (error) {
    console.error("End game session error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to end game session",
      error: error.message,
    });
  }
};

// Add move to game session
export const addMove = async (req, res) => {
  try {
    const { id } = req.params;
    const { piece, action, position, rotation } = req.body;

    const gameSession = await GameSession.findById(id);
    if (!gameSession || gameSession.status !== "active") {
      return res.status(404).json({
        success: false,
        message: "Active game session not found",
      });
    }

    const move = {
      timestamp: new Date(),
      piece,
      action,
      position,
      rotation,
    };

    gameSession.moves.push(move);
    await gameSession.save();

    res.json({
      success: true,
      message: "Move recorded successfully",
    });
  } catch (error) {
    console.error("Add move error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to record move",
      error: error.message,
    });
  }
};

// Add decision point (for economics research)
export const addDecisionPoint = async (req, res) => {
  try {
    const { id } = req.params;
    const { situation, choice, context } = req.body;

    const gameSession = await GameSession.findById(id);
    if (!gameSession) {
      return res.status(404).json({
        success: false,
        message: "Game session not found",
      });
    }

    const decisionPoint = {
      timestamp: new Date(),
      situation,
      choice,
      context,
    };

    gameSession.decisionPoints.push(decisionPoint);
    await gameSession.save();

    res.json({
      success: true,
      message: "Decision point recorded successfully",
    });
  } catch (error) {
    console.error("Add decision point error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to record decision point",
      error: error.message,
    });
  }
};

// Get game sessions for a player
export const getGameSessions = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const gameSessions = await GameSession.find({ sessionId })
      .sort({ gameStart: -1 })
      .skip(skip)
      .limit(limit)
      .select("-moves -decisionPoints"); // Exclude heavy fields for list view

    const total = await GameSession.countDocuments({ sessionId });

    res.json({
      success: true,
      data: {
        gameSessions,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total,
        },
      },
    });
  } catch (error) {
    console.error("Get game sessions error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve game sessions",
      error: error.message,
    });
  }
};

// Helper function to update player stats
const updatePlayerStats = async (gameSession) => {
  try {
    const stats = await PlayerStats.findOne({
      sessionId: gameSession.sessionId,
    });
    if (!stats) return;

    // Update aggregate stats
    stats.totalGames += 1;
    stats.totalPlayTime += gameSession.totalTime;
    stats.totalScore += gameSession.score;
    stats.totalLines += gameSession.lines;

    // Update best performances
    if (gameSession.score > stats.highScore)
      stats.highScore = gameSession.score;
    if (gameSession.level > stats.maxLevel) stats.maxLevel = gameSession.level;
    if (gameSession.lines > stats.maxLines) stats.maxLines = gameSession.lines;
    if (gameSession.totalTime > stats.longestGame)
      stats.longestGame = gameSession.totalTime;

    // Update averages
    stats.avgScore = stats.totalScore / stats.totalGames;
    stats.avgGameTime = stats.totalPlayTime / stats.totalGames;
    stats.avgLinesPerGame = stats.totalLines / stats.totalGames;

    // Update skill progression
    stats.improvement.gamesPlayed = stats.totalGames;
    stats.improvement.skillProgression.push({
      gameNumber: stats.totalGames,
      score: gameSession.score,
      efficiency: gameSession.efficiency || 0,
      timestamp: gameSession.gameEnd,
    });

    stats.lastUpdated = new Date();
    await stats.save();
  } catch (error) {
    console.error("Update player stats error:", error);
  }
};
