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
    name: "Rain Highway",
    unlockScore: 15000,
    trafficDensity: 2.5,
    bgColors: {
      sky: "#0d1520",
      road: "#1a2030",
      roadEdge: "#252c40",
      grass: "#0a1018",
      dashLine: "#99bbff",
      centerLine: "#6699ff",
    },
    neonAccent: "#6699ff",
  },
  {
    id: 5,
    name: "Bridge",
    unlockScore: 25000,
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
    id: 6,
    name: "Volcano",
    unlockScore: 40000,
    trafficDensity: 3.0,
    bgColors: {
      sky: "#200800",
      road: "#301008",
      roadEdge: "#401810",
      grass: "#600c00",
      dashLine: "#ff6600",
      centerLine: "#ff4400",
    },
    neonAccent: "#ff4400",
  },
  {
    id: 7,
    name: "Night City",
    unlockScore: 55000,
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
  {
    id: 8,
    name: "Arctic",
    unlockScore: 70000,
    trafficDensity: 3.8,
    bgColors: {
      sky: "#0a1520",
      road: "#c8d8e8",
      roadEdge: "#b0c4d8",
      grass: "#dce8f0",
      dashLine: "#ffffff",
      centerLine: "#88ccff",
    },
    neonAccent: "#88ccff",
  },
  {
    id: 9,
    name: "Space Tunnel",
    unlockScore: 90000,
    trafficDensity: 4.2,
    bgColors: {
      sky: "#000008",
      road: "#050510",
      roadEdge: "#0a0a20",
      grass: "#020210",
      dashLine: "#aa44ff",
      centerLine: "#7700ff",
    },
    neonAccent: "#aa44ff",
  },
  {
    id: 10,
    name: "Inferno",
    unlockScore: 120000,
    trafficDensity: 5.0,
    bgColors: {
      sky: "#100000",
      road: "#1a0000",
      roadEdge: "#280000",
      grass: "#0d0000",
      dashLine: "#ff2200",
      centerLine: "#ff0000",
    },
    neonAccent: "#ff0000",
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
