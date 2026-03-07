import type { LevelDefinition } from "./types";

export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    name: "City",
    unlockScore: 0,
    trafficDensity: 1.2,
    bgColors: {
      sky: "#1a1a2e",
      road: "#2c2c3e",
      roadEdge: "#3a3a4e",
      grass: "#16213e",
      dashLine: "#ffffff",
      centerLine: "#ffff00",
    },
    neonAccent: "#00d4ff",
  },
  {
    id: 2,
    name: "Desert",
    unlockScore: 2000,
    trafficDensity: 1.8,
    bgColors: {
      sky: "#2d1b00",
      road: "#4a3520",
      roadEdge: "#5a4530",
      grass: "#8b6914",
      dashLine: "#ffffff",
      centerLine: "#ffcc00",
    },
    neonAccent: "#ff8c00",
  },
  {
    id: 3,
    name: "Forest",
    unlockScore: 8000,
    trafficDensity: 2.2,
    bgColors: {
      sky: "#0d1f0d",
      road: "#1a2a1a",
      roadEdge: "#253525",
      grass: "#1a4a1a",
      dashLine: "#e0ffe0",
      centerLine: "#88ff88",
    },
    neonAccent: "#44ff44",
  },
  {
    id: 4,
    name: "Bridge",
    unlockScore: 20000,
    trafficDensity: 2.8,
    bgColors: {
      sky: "#001a2e",
      road: "#1a2535",
      roadEdge: "#253040",
      grass: "#003366",
      dashLine: "#ffffff",
      centerLine: "#00aaff",
    },
    neonAccent: "#00aaff",
  },
  {
    id: 5,
    name: "Night City",
    unlockScore: 40000,
    trafficDensity: 3.5,
    bgColors: {
      sky: "#0a0010",
      road: "#120018",
      roadEdge: "#1e0030",
      grass: "#08000e",
      dashLine: "#ff00ff",
      centerLine: "#ff00ff",
    },
    neonAccent: "#ff00ff",
  },
];

export function getLevelForScore(score: number): LevelDefinition {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (score >= level.unlockScore) {
      current = level;
    }
  }
  return current;
}
