import { GameConfig } from "../models/GameConfig.js";
import { connectDB } from "../config/db.js";
import { config } from "dotenv";
config();

const defaultConfigs = [
  {
    configId: "classic",
    name: "Classic Tetris",
    description: "Traditional Tetris gameplay for baseline measurement",
    initialSpeed: 1000,
    speedIncrease: 0.9,
    maxSpeed: 50,
    startingLevel: 1,
    linesPerLevel: 10,
    rewardStructure: {
      type: "linear",
      baseReward: 100,
      riskMultiplier: 1.0,
    },
    randomEvents: {
      enabled: false,
    },
    researchGroup: "control",
    theme: "classic",
  },
  {
    configId: "high-risk-high-reward",
    name: "High Risk, High Reward",
    description: "Faster pace with exponential scoring for risk analysis",
    initialSpeed: 500,
    speedIncrease: 0.85,
    maxSpeed: 30,
    startingLevel: 1,
    linesPerLevel: 8,
    scoring: {
      single: 80,
      double: 250,
      triple: 750,
      tetris: 3000,
      softDrop: 2,
      hardDrop: 5,
    },
    rewardStructure: {
      type: "exponential",
      baseReward: 50,
      riskMultiplier: 2.0,
    },
    randomEvents: {
      enabled: true,
      frequency: 0.15,
      types: ["speedBoost", "bonus"],
    },
    researchGroup: "experimental_a",
    theme: "neon",
  },
  {
    configId: "safe-steady",
    name: "Safe & Steady",
    description:
      "Slower pace with guaranteed rewards for safety preference analysis",
    initialSpeed: 1500,
    speedIncrease: 0.95,
    maxSpeed: 100,
    startingLevel: 1,
    linesPerLevel: 15,
    scoring: {
      single: 60,
      double: 120,
      triple: 240,
      tetris: 800,
      softDrop: 1,
      hardDrop: 2,
    },
    rewardStructure: {
      type: "logarithmic",
      baseReward: 150,
      riskMultiplier: 0.5,
    },
    randomEvents: {
      enabled: false,
    },
    researchGroup: "experimental_b",
    theme: "nature",
  },
  {
    configId: "uncertainty-test",
    name: "Uncertainty Challenge",
    description:
      "Variable conditions to test decision-making under uncertainty",
    initialSpeed: 800,
    speedIncrease: 0.88,
    maxSpeed: 40,
    startingLevel: 1,
    linesPerLevel: 10,
    rewardStructure: {
      type: "linear",
      baseReward: 100,
      riskMultiplier: 1.5,
    },
    randomEvents: {
      enabled: true,
      frequency: 0.25,
      types: ["speedBoost", "garbage", "bonus", "freeze"],
    },
    researchGroup: "experimental_c",
    theme: "chaos",
  },
];

export const seedGameConfigs = async () => {
  try {
    console.log("🌱 Seeding game configurations...");

    for (const config of defaultConfigs) {
      const existing = await GameConfig.findOne({ configId: config.configId });
      if (!existing) {
        await GameConfig.create(config);
        console.log(`✅ Created config: ${config.name}`);
      } else {
        console.log(`⏭️  Config already exists: ${config.name}`);
      }
    }

    console.log("🎉 Game configurations seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding configurations:", error);
    throw error;
  }
};

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  connectDB()
    .then(seedGameConfigs)
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
