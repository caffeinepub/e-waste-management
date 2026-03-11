import { type LEVELS, getLevelForScore } from "./levels";
import { ROAD_LEFT, ROAD_RIGHT, getLaneCenter } from "./renderer";
import type {
  GameState,
  InputState,
  Particle,
  PlayerBike,
  Vehicle,
  VehicleType,
} from "./types";

const PLAYER_WIDTH = 46;
const PLAYER_HEIGHT = 88;
const BASE_ROAD_SCROLL = 4;
const INVINCIBILITY_FRAMES = 120;

// Vehicle size configs
const VEHICLE_SIZES: Record<VehicleType, { w: number; h: number }> = {
  car: { w: 36, h: 64 },
  truck: { w: 42, h: 90 },
  bus: { w: 48, h: 100 },
  suv: { w: 40, h: 72 },
};

const VEHICLE_COLORS: Record<
  VehicleType,
  { color: string; accentColor: string }[]
> = {
  car: [
    { color: "#e74c3c", accentColor: "#c0392b" },
    { color: "#ffffff", accentColor: "#eeeeee" },
    { color: "#3498db", accentColor: "#2980b9" },
    { color: "#2ecc71", accentColor: "#27ae60" },
    { color: "#f39c12", accentColor: "#d68910" },
  ],
  truck: [
    { color: "#2c3e50", accentColor: "#34495e" },
    { color: "#1a5276", accentColor: "#21618c" },
    { color: "#7f8c8d", accentColor: "#95a5a6" },
  ],
  bus: [
    { color: "#f1c40f", accentColor: "#d4ac0d" },
    { color: "#e67e22", accentColor: "#ca6f1e" },
  ],
  suv: [
    { color: "#1abc9c", accentColor: "#17a589" },
    { color: "#9b59b6", accentColor: "#8e44ad" },
    { color: "#e74c3c", accentColor: "#c0392b" },
    { color: "#34495e", accentColor: "#2c3e50" },
  ],
};

export function createInitialPlayer(
  canvasWidth: number,
  canvasHeight: number,
): PlayerBike {
  return {
    x: canvasWidth / 2 - PLAYER_WIDTH / 2,
    y: canvasHeight - 150,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    speed: 0,
    targetSpeed: 0,
    lateralSpeed: 0,
    lane: 1,
    invincible: false,
    invincibleTimer: 0,
    lives: 3,
  };
}

export function updatePlayer(
  player: PlayerBike,
  input: InputState,
  bike: { speed: number; accel: number; handling: number },
  canvasWidth: number,
  dt: number,
): PlayerBike {
  const maxSpeed = bike.speed * 1.2;
  const accelRate = bike.accel * 0.04 * dt;
  const brakeRate = 0.03 * dt;
  const lateralAccel = bike.handling * 0.25 * dt;
  const lateralFriction = 0.85;

  // Forward speed
  let { speed, targetSpeed, lateralSpeed } = player;

  if (input.accelerate) {
    targetSpeed = maxSpeed;
    speed = Math.min(speed + accelRate, maxSpeed);
  } else {
    targetSpeed = Math.max(targetSpeed - brakeRate, 2);
    speed = Math.max(speed - brakeRate * 0.5, 2);
  }

  // Lateral movement
  if (input.left) {
    lateralSpeed -= lateralAccel;
  }
  if (input.right) {
    lateralSpeed += lateralAccel;
  }
  if (!input.left && !input.right) {
    lateralSpeed *= lateralFriction;
  }

  // Clamp lateral speed
  const maxLateral = bike.handling * 0.4;
  lateralSpeed = Math.max(-maxLateral, Math.min(maxLateral, lateralSpeed));

  const roadLeft = canvasWidth * ROAD_LEFT;
  const roadRight = canvasWidth * ROAD_RIGHT;
  let newX = player.x + lateralSpeed;
  newX = Math.max(roadLeft + 4, Math.min(roadRight - player.width - 4, newX));

  // Invincibility
  let { invincible, invincibleTimer } = player;
  if (invincible) {
    invincibleTimer--;
    if (invincibleTimer <= 0) {
      invincible = false;
      invincibleTimer = 0;
    }
  }

  return {
    ...player,
    x: newX,
    speed,
    targetSpeed,
    lateralSpeed,
    invincible,
    invincibleTimer,
  };
}

export function spawnVehicle(state: GameState, canvasWidth: number): Vehicle {
  const types: VehicleType[] = ["car", "car", "car", "truck", "bus", "suv"];
  const typeWeights =
    state.currentLevel.id >= 4 ? [3, 3, 3, 2, 2, 2] : [4, 4, 4, 2, 1, 1];

  const totalWeight = typeWeights.reduce((a, b) => a + b, 0);
  let rand = Math.random() * totalWeight;
  let type: VehicleType = "car";
  for (let i = 0; i < types.length; i++) {
    rand -= typeWeights[i];
    if (rand <= 0) {
      type = types[i];
      break;
    }
  }

  const size = VEHICLE_SIZES[type];
  const colorOptions = VEHICLE_COLORS[type];
  const colorPick =
    colorOptions[Math.floor(Math.random() * colorOptions.length)];

  // Pick a random lane (0, 1, or 2)
  const lane = Math.floor(Math.random() * 3);
  const cx = getLaneCenter(lane, canvasWidth);

  // Vary the base traffic speed per level
  const baseTrafficSpeed = 1.5 + state.currentLevel.id * 0.4;
  const speedVar = (Math.random() - 0.5) * 1.2;
  const vehicleSpeed = baseTrafficSpeed + speedVar;

  return {
    id: state.vehicleIdCounter,
    x: cx - size.w / 2,
    y: -size.h - 10,
    width: size.w,
    height: size.h,
    speed: vehicleSpeed,
    type,
    lane,
    color: colorPick.color,
    accentColor: colorPick.accentColor,
  };
}

export function updateVehicles(
  vehicles: Vehicle[],
  playerSpeed: number,
  dt: number,
): Vehicle[] {
  // Vehicle appears to move toward player — that's relative speed
  const relativeSpeed = BASE_ROAD_SCROLL + playerSpeed;
  return vehicles
    .map((v) => ({
      ...v,
      y: v.y + (relativeSpeed - v.speed) * dt,
    }))
    .filter((v) => v.y < 800 + v.height); // remove off-screen vehicles
}

export function checkCollisions(
  player: PlayerBike,
  vehicles: Vehicle[],
): boolean {
  if (player.invincible) return false;

  const px = player.x + 4;
  const py = player.y + 6;
  const pw = player.width - 8;
  const ph = player.height - 8;

  for (const v of vehicles) {
    const vx = v.x + 4;
    const vy = v.y + 4;
    const vw = v.width - 8;
    const vh = v.height - 8;

    if (px < vx + vw && px + pw > vx && py < vy + vh && py + ph > vy) {
      return true;
    }
  }
  return false;
}

export function createCollisionParticles(
  x: number,
  y: number,
  color: string,
): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < 20; i++) {
    const angle = (Math.PI * 2 * i) / 20;
    const speed = 2 + Math.random() * 4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 45 + Math.random() * 30,
      maxLife: 75,
      color,
      radius: 3 + Math.random() * 3,
    });
  }
  return particles;
}

export function updateParticles(particles: Particle[]): Particle[] {
  return particles
    .map((p) => ({
      ...p,
      x: p.x + p.vx,
      y: p.y + p.vy,
      vy: p.vy + 0.1, // gravity
      life: p.life - 1,
    }))
    .filter((p) => p.life > 0);
}

export function calculateScore(
  current: number,
  playerSpeed: number,
  dt: number,
): number {
  const multiplier = getSpeedMultiplier(playerSpeed);
  return current + playerSpeed * multiplier * dt * 0.5;
}

export function getSpeedMultiplier(speed: number): number {
  if (speed >= 10) return 5;
  if (speed >= 8) return 4;
  if (speed >= 6) return 3;
  if (speed >= 4) return 2;
  return 1;
}

export function shouldSpawnVehicle(
  spawnTimer: number,
  level: (typeof LEVELS)[0],
  playerSpeed: number,
): boolean {
  // spawn interval in frames, shorter = more traffic
  const baseInterval = 60;
  const densityFactor = level.trafficDensity;
  const speedFactor = 1 + playerSpeed * 0.05;
  const interval = baseInterval / (densityFactor * speedFactor);
  return spawnTimer >= interval;
}

export function activateInvincibility(player: PlayerBike): PlayerBike {
  return {
    ...player,
    invincible: true,
    invincibleTimer: INVINCIBILITY_FRAMES,
    lives: player.lives - 1,
  };
}

export function getNewLevelForScore(score: number): (typeof LEVELS)[0] {
  return getLevelForScore(score);
}
