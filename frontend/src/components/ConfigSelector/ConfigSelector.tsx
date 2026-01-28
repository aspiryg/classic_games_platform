import React, { useState, useEffect } from "react";
import { useGame } from "../../contexts/GameContext";
import type { GameConfig } from "../../types/gameTypes";
import { apiService } from "../../services/apiService";

const ConfigSelector: React.FC = () => {
  const { gameConfig, actions, analytics } = useGame();
  const [configs, setConfigs] = useState<GameConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedConfigId, setSelectedConfigId] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    loadConfigs();
  }, []);

  const loadConfigs = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await apiService.getGameConfigs();
      if (response.success && response.data) {
        const activeConfigs = response.data.filter((config) => config.isActive);
        setConfigs(activeConfigs);

        // Auto-select first config if none selected
        if (!selectedConfigId && activeConfigs.length > 0) {
          setSelectedConfigId(activeConfigs[0].configId);
        }

        // If current config is loaded, select it
        if (gameConfig) {
          setSelectedConfigId(gameConfig.configId);
        }
      } else {
        setError("Failed to load configurations");
      }
    } catch (error) {
      console.error("Failed to load configs:", error);
      setError("Error loading configurations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfigSelect = async (configId: string) => {
    if (configId === selectedConfigId) return;

    setSelectedConfigId(configId);
    await actions.loadGameConfig(configId);

    // Record decision for analytics
    const selectedConfig = configs.find((c) => c.configId === configId);
    if (selectedConfig) {
      await analytics.recordDecision("config_selection", "selected_config", {
        configId,
        configName: selectedConfig.name,
        researchGroup: selectedConfig.researchGroup,
        riskMultiplier: selectedConfig.rewardStructure.riskMultiplier,
        rewardType: selectedConfig.rewardStructure.type,
        initialSpeed: selectedConfig.initialSpeed,
      });
    }
  };

  const getDifficultyBadge = (config: GameConfig) => {
    const riskLevel = config.rewardStructure.riskMultiplier;
    const speed = config.initialSpeed;

    let difficulty = "Low";
    let colorClass = "bg-green-600";

    if (riskLevel > 1.5 || speed < 500) {
      difficulty = "Extreme";
      colorClass = "bg-red-600";
    } else if (riskLevel > 1.2 || speed < 700) {
      difficulty = "High";
      colorClass = "bg-orange-600";
    } else if (riskLevel > 1.0 || speed < 1000) {
      difficulty = "Medium";
      colorClass = "bg-yellow-600";
    }

    return (
      <span
        className={`${colorClass} text-white px-2 py-1 rounded text-xs font-bold`}
      >
        {difficulty}
      </span>
    );
  };

  const getRewardStructureBadge = (type: string) => {
    const colors = {
      linear: "bg-blue-600",
      exponential: "bg-purple-600",
      logarithmic: "bg-teal-600",
    };

    return (
      <span
        className={`${
          colors[type as keyof typeof colors] || "bg-gray-600"
        } text-white px-2 py-1 rounded text-xs`}
      >
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="game-panel">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto"></div>
          <div className="mt-2 text-gray-400">Loading configurations...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="game-panel">
        <div className="text-center text-red-400">
          <div className="mb-2">⚠️ Error</div>
          <div className="text-sm">{error}</div>
          <button onClick={loadConfigs} className="btn-secondary mt-3">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-panel">
      <h3 className="text-lg font-bold mb-4 text-center text-cyan-300">
        Game Configuration
      </h3>

      {gameConfig && (
        <div className="mb-4 p-3 bg-blue-900 bg-opacity-30 border border-blue-600 rounded">
          <div className="text-sm font-bold text-blue-300">
            ✅ Current: {gameConfig.name}
          </div>
          <div className="text-xs text-gray-400">{gameConfig.description}</div>
          <div className="flex gap-2 mt-2">
            {getDifficultyBadge(gameConfig)}
            {getRewardStructureBadge(gameConfig.rewardStructure.type)}
          </div>
        </div>
      )}

      <div className="space-y-3 max-h-80 overflow-y-auto">
        {configs.length === 0 ? (
          <div className="text-center text-gray-400 py-4">
            No configurations available
          </div>
        ) : (
          configs.map((config) => (
            <div
              key={config.configId}
              className={`border rounded p-3 cursor-pointer transition-all hover:shadow-lg ${
                selectedConfigId === config.configId
                  ? "border-blue-400 bg-blue-900 bg-opacity-20 shadow-blue-500/20"
                  : "border-gray-600 hover:border-gray-500 bg-gray-800"
              }`}
              onClick={() => handleConfigSelect(config.configId)}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="font-bold text-sm">{config.name}</div>
                {getDifficultyBadge(config)}
              </div>

              <div className="text-xs text-gray-400 mb-3">
                {config.description}
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {getRewardStructureBadge(config.rewardStructure.type)}
                {config.randomEvents.enabled && (
                  <span className="bg-orange-600 text-white px-2 py-1 rounded text-xs">
                    Random Events
                  </span>
                )}
                {config.researchGroup && (
                  <span className="bg-gray-600 text-white px-2 py-1 rounded text-xs">
                    {config.researchGroup}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-gray-400">Speed:</span>{" "}
                  {config.initialSpeed}ms
                </div>
                <div>
                  <span className="text-gray-400">Risk:</span>{" "}
                  {config.rewardStructure.riskMultiplier}x
                </div>
                <div>
                  <span className="text-gray-400">Board:</span>{" "}
                  {config.boardWidth}×{config.boardHeight}
                </div>
                <div>
                  <span className="text-gray-400">Start Lv:</span>{" "}
                  {config.startingLevel}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={() => selectedConfigId && handleConfigSelect(selectedConfigId)}
        disabled={
          !selectedConfigId ||
          selectedConfigId === gameConfig?.configId ||
          configs.length === 0
        }
        className="btn-primary w-full mt-4"
      >
        {gameConfig?.configId === selectedConfigId
          ? "✓ Current Configuration"
          : "Load Configuration"}
      </button>

      {/* Stats */}
      <div className="text-xs text-gray-500 text-center mt-2">
        {configs.length} configuration{configs.length !== 1 ? "s" : ""}{" "}
        available
      </div>
    </div>
  );
};

export default ConfigSelector;
