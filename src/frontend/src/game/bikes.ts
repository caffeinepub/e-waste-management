import type { BikeDefinition } from "./types";

export const BIKES: BikeDefinition[] = [
  {
    id: "street_rider",
    name: "Street Rider",
    speed: 5,
    accel: 3,
    handling: 4,
    unlockScore: 0,
    color: "#e74c3c",
    accentColor: "#c0392b",
    description:
      "A reliable starter bike. Balanced performance for the open road.",
  },
  {
    id: "sport_x",
    name: "Sport X",
    speed: 7,
    accel: 5,
    handling: 5,
    unlockScore: 5000,
    color: "#f39c12",
    accentColor: "#e67e22",
    description:
      "Sporty chassis with improved acceleration and sharp cornering.",
  },
  {
    id: "cruiser",
    name: "Cruiser",
    speed: 6,
    accel: 3,
    handling: 3,
    unlockScore: 10000,
    color: "#8e44ad",
    accentColor: "#6c3483",
    description: "Heavy-set but powerful. Built for long hauls on the highway.",
  },
  {
    id: "superbike",
    name: "Superbike",
    speed: 9,
    accel: 7,
    handling: 6,
    unlockScore: 25000,
    color: "#1abc9c",
    accentColor: "#16a085",
    description: "Track-bred speed machine. High velocity, precise handling.",
  },
  {
    id: "monster",
    name: "Monster",
    speed: 8,
    accel: 6,
    handling: 4,
    unlockScore: 50000,
    color: "#e67e22",
    accentColor: "#d35400",
    description:
      "Brute force on two wheels. Raw power, slightly unpredictable.",
  },
  {
    id: "ghost_racer",
    name: "Ghost Racer",
    speed: 10,
    accel: 9,
    handling: 8,
    unlockScore: 100000,
    color: "#00d4ff",
    accentColor: "#0099cc",
    description:
      "A legendary machine. Blistering speed with ghostly precision.",
  },
];
