import { Session } from "../models/Session.js";
import { PlayerStats } from "../models/PlayerStats.js";
import { v4 as uuidv4 } from "uuid";

// Create a new session
export const createSession = async (req, res) => {
  try {
    const { anonId: providedAnonId, meta } = req.body;

    // Generate unique anonymous ID if not provided
    const anonId = providedAnonId || uuidv4();

    // Check if session already exists return existing
    const existingSession = await Session.findOne({ anonId });
    if (existingSession) {
      return res.status(200).json({
        success: true,
        message: "Session already exists",
        data: {
          sessionId: existingSession._id,
          anonId: existingSession.anonId,
          sessionStart: existingSession.meta.sessionStart,
        },
      });
    }

    const sessionData = {
      anonId,
      meta: {
        ua: req.headers["user-agent"] || meta?.ua || "",
        ip: req.ip || req.connection.remoteAddress || meta?.ip,
        sessionStart: new Date(),
        totalPlayTime: 0,
      },
      isActive: true,
    };

    const session = new Session(sessionData);
    await session.save();

    // Create initial player stats
    const playerStats = new PlayerStats({ sessionId: session._id });
    await playerStats.save();

    res.status(201).json({
      success: true,
      message: "Session created successfully",
      data: {
        sessionId: session._id,
        anonId: session.anonId,
        sessionStart: session.meta.sessionStart,
      },
    });
  } catch (error) {
    console.error("Create session error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create session",
      error: error.message,
    });
  }
};

// Get session by ID
export const getSession = async (req, res) => {
  try {
    const { id } = req.params;

    const session = await Session.findById(id);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    res.json({
      success: true,
      data: session,
    });
  } catch (error) {
    console.error("Get session error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve session",
      error: error.message,
    });
  }
};

// Update session (e.g., end session)
export const updateSession = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const session = await Session.findByIdAndUpdate(
      id,
      {
        ...updates,
        "meta.sessionEnd": updates.isActive === false ? new Date() : undefined,
      },
      { new: true, runValidators: true }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    res.json({
      success: true,
      message: "Session updated successfully",
      data: session,
    });
  } catch (error) {
    console.error("Update session error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update session",
      error: error.message,
    });
  }
};

// Get active sessions (for admin/monitoring)
export const getActiveSessions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const sessions = await Session.find({ isActive: true })
      .sort({ "meta.sessionStart": -1 })
      .skip(skip)
      .limit(limit);

    const total = await Session.countDocuments({ isActive: true });

    res.json({
      success: true,
      data: {
        sessions,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total,
        },
      },
    });
  } catch (error) {
    console.error("Get active sessions error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve active sessions",
      error: error.message,
    });
  }
};
