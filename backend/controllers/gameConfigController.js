import { GameConfig } from "../models/GameConfig.js";

// Create a new game configuration
export const createGameConfig = async (req, res) => {
  try {
    const configData = req.body;

    // Check if config ID already exists
    const existingConfig = await GameConfig.findOne({
      configId: configData.configId,
    });
    if (existingConfig) {
      return res.status(409).json({
        success: false,
        message: "Configuration ID already exists",
      });
    }

    const gameConfig = new GameConfig(configData);
    await gameConfig.save();

    res.status(201).json({
      success: true,
      message: "Game configuration created successfully",
      data: gameConfig,
    });
  } catch (error) {
    console.error("Create game config error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create game configuration",
      error: error.message,
    });
  }
};

// Get all active game configurations
export const getGameConfigs = async (req, res) => {
  try {
    const { researchGroup, active = "true" } = req.query;

    const filter = {};
    if (active === "true") filter.isActive = true;
    if (researchGroup) filter.researchGroup = researchGroup;

    const configs = await GameConfig.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: configs,
    });
  } catch (error) {
    console.error("Get game configs error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve game configurations",
      error: error.message,
    });
  }
};

// Get specific game configuration
export const getGameConfig = async (req, res) => {
  try {
    const { configId } = req.params;

    const config = await GameConfig.findOne({ configId, isActive: true });
    if (!config) {
      return res.status(404).json({
        success: false,
        message: "Game configuration not found",
      });
    }

    res.json({
      success: true,
      data: config,
    });
  } catch (error) {
    console.error("Get game config error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve game configuration",
      error: error.message,
    });
  }
};

// Update game configuration
export const updateGameConfig = async (req, res) => {
  try {
    const { configId } = req.params;
    const updates = req.body;

    const config = await GameConfig.findOneAndUpdate({ configId }, updates, {
      new: true,
      runValidators: true,
    });

    if (!config) {
      return res.status(404).json({
        success: false,
        message: "Game configuration not found",
      });
    }

    res.json({
      success: true,
      message: "Game configuration updated successfully",
      data: config,
    });
  } catch (error) {
    console.error("Update game config error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update game configuration",
      error: error.message,
    });
  }
};

// Delete (deactivate) game configuration
export const deleteGameConfig = async (req, res) => {
  try {
    const { configId } = req.params;

    const config = await GameConfig.findOneAndUpdate(
      { configId },
      { isActive: false },
      { new: true }
    );

    if (!config) {
      return res.status(404).json({
        success: false,
        message: "Game configuration not found",
      });
    }

    res.json({
      success: true,
      message: "Game configuration deactivated successfully",
    });
  } catch (error) {
    console.error("Delete game config error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to deactivate game configuration",
      error: error.message,
    });
  }
};
