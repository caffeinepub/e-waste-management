// TypeScript types for Racing Moto+

export type ScreenType = "title" | "bikeSelect" | "game" | "gameover";

export interface BikeDefinition {
  id: string;
  name: string;
  speed: number; // max speed (1-10)
  accel: number; // acceleration (1-10)
  handling: number; // lateral speed (1-10)
  unlockScore: number; // score needed to unlock
  color: string; // main body color (hex for canvas)
  accentColor: string; // accent color
  description: string;
}

export interface LevelDefinition {
  id: number;
  name: string;
  unlockScore: number;
  trafficDensity: number; // vehicles per second
  bgColors: {
    sky: string;
    road: string;
    roadEdge: string;
    grass: string;
    dashLine: string;
    centerLine: string;
  };
  neonAccent: string;
}

export type VehicleType = "car" | "truck" | "bus" | "suv";

export interface Vehicle {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  type: VehicleType;
  color: string;
  accentColor: string;
  lane: number; // 0, 1, or 2
}

export interface PlayerBike {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number; // current forward speed
  targetSpeed: number; // speed we're accelerating toward
  lateralSpeed: number; // current left/right speed
  lane: number; // visual lane position (can be fractional)
  invincible: boolean; // brief after collision
  invincibleTimer: number;
  lives: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  radius: number;
}

export interface GameState {
  screen: ScreenType;
  selectedBike: BikeDefinition;
  currentLevel: LevelDefinition;
  player: PlayerBike;
  vehicles: Vehicle[];
  particles: Particle[];
  score: number;
  distance: number;
  roadOffset: number; // scrolling offset for road lines
  spawnTimer: number;
  speedMultiplier: number;
  levelUpFlash: number; // countdown for level up message
  paused: boolean;
  gameOver: boolean;
  frameCount: number;
  vehicleIdCounter: number;
  timeElapsed: number; // seconds since level start
}

export interface InputState {
  left: boolean;
  right: boolean;
  accelerate: boolean;
}

export interface StoredData {
  bestScore: number;
  unlockedBikes: string[];
}
