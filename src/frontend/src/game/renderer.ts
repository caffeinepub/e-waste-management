import type {
  BikeDefinition,
  GameState,
  Particle,
  PlayerBike,
  Vehicle,
} from "./types";
import type { LevelDefinition } from "./types";

export const ROAD_LEFT = 0.1; // fraction of canvas width
export const ROAD_RIGHT = 0.9;
export const LANE_COUNT = 3;

function getRoadBounds(canvasWidth: number) {
  const left = canvasWidth * ROAD_LEFT;
  const right = canvasWidth * ROAD_RIGHT;
  const width = right - left;
  return { left, right, width };
}

export function getLaneCenter(lane: number, canvasWidth: number): number {
  const { left, width } = getRoadBounds(canvasWidth);
  const laneWidth = width / LANE_COUNT;
  return left + laneWidth * (lane + 0.5);
}

// ─── Background / Road ───────────────────────────────────────────────────────

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  level: LevelDefinition,
  roadOffset: number,
  canvasWidth: number,
  canvasHeight: number,
) {
  const { left, right } = getRoadBounds(canvasWidth);

  // Sky / environment edges
  ctx.fillStyle = level.bgColors.sky;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Grass / terrain on sides
  ctx.fillStyle = level.bgColors.grass;
  ctx.fillRect(0, 0, left, canvasHeight);
  ctx.fillRect(right, 0, canvasWidth - right, canvasHeight);

  // Road surface
  ctx.fillStyle = level.bgColors.road;
  ctx.fillRect(left, 0, right - left, canvasHeight);

  // Road edge lines
  ctx.strokeStyle = level.bgColors.roadEdge;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(left, 0);
  ctx.lineTo(left, canvasHeight);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(right, 0);
  ctx.lineTo(right, canvasHeight);
  ctx.stroke();

  // Dashed lane dividers
  const { width } = getRoadBounds(canvasWidth);
  const laneWidth = width / LANE_COUNT;
  const dashLen = 40;
  const gapLen = 30;
  const totalPattern = dashLen + gapLen;

  ctx.strokeStyle = level.bgColors.dashLine;
  ctx.lineWidth = 2;
  ctx.setLineDash([dashLen, gapLen]);

  for (let lane = 1; lane < LANE_COUNT; lane++) {
    const x = left + laneWidth * lane;
    // Offset scrolling
    const startY = (roadOffset % totalPattern) - gapLen;
    ctx.beginPath();
    ctx.moveTo(x, startY);
    ctx.lineTo(x, canvasHeight + totalPattern);
    ctx.stroke();
  }

  ctx.setLineDash([]);

  // Center divider (double line) — between lane 1 and 2
  const centerX = left + width / 2;
  ctx.strokeStyle = level.bgColors.centerLine;
  ctx.lineWidth = 2;

  const startY2 = (roadOffset % totalPattern) - gapLen;
  ctx.setLineDash([dashLen, gapLen]);
  ctx.beginPath();
  ctx.moveTo(centerX - 4, startY2);
  ctx.lineTo(centerX - 4, canvasHeight + totalPattern);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(centerX + 4, startY2);
  ctx.lineTo(centerX + 4, canvasHeight + totalPattern);
  ctx.stroke();
  ctx.setLineDash([]);

  // Road markings — subtle atmospheric lines
  drawAtmosphere(ctx, level, canvasWidth, canvasHeight);
}

function drawAtmosphere(
  ctx: CanvasRenderingContext2D,
  level: LevelDefinition,
  canvasWidth: number,
  canvasHeight: number,
) {
  // Level-specific decorative elements
  if (level.id === 5) {
    // Night City: neon glow on road edges
    const { left, right } = getRoadBounds(canvasWidth);
    ctx.shadowColor = level.neonAccent;
    ctx.shadowBlur = 12;
    ctx.strokeStyle = `${level.neonAccent}88`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left + 2, 0);
    ctx.lineTo(left + 2, canvasHeight);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(right - 2, 0);
    ctx.lineTo(right - 2, canvasHeight);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
}

// ─── Vehicles ────────────────────────────────────────────────────────────────

export function drawVehicle(ctx: CanvasRenderingContext2D, vehicle: Vehicle) {
  const { x, y, width: w, height: h, type, color, accentColor } = vehicle;

  ctx.save();

  switch (type) {
    case "car":
      drawCar(ctx, x, y, w, h, color, accentColor);
      break;
    case "truck":
      drawTruck(ctx, x, y, w, h, color, accentColor);
      break;
    case "bus":
      drawBus(ctx, x, y, w, h, color, accentColor);
      break;
    case "suv":
      drawSUV(ctx, x, y, w, h, color, accentColor);
      break;
  }

  ctx.restore();
}

function drawCar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  accent: string,
) {
  // Body
  ctx.fillStyle = color;
  roundRect(ctx, x, y, w, h, 6);
  ctx.fill();

  // Roof cabin
  ctx.fillStyle = accent;
  const roofInset = w * 0.15;
  const roofH = h * 0.35;
  const roofY = y + h * 0.15;
  roundRect(ctx, x + roofInset, roofY, w - roofInset * 2, roofH, 4);
  ctx.fill();

  // Windshield (front — top of the car since traffic moves toward player)
  ctx.fillStyle = "rgba(180,220,255,0.6)";
  ctx.fillRect(x + roofInset + 2, roofY, w - roofInset * 2 - 4, roofH * 0.55);

  // Headlights (at bottom — facing player)
  ctx.fillStyle = "#ffffcc";
  ctx.fillRect(x + 4, y + h - 8, 8, 5);
  ctx.fillRect(x + w - 12, y + h - 8, 8, 5);

  // Taillights (at top)
  ctx.fillStyle = "#ff4444";
  ctx.fillRect(x + 4, y + 2, 8, 4);
  ctx.fillRect(x + w - 12, y + 2, 8, 4);
}

function drawTruck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  accent: string,
) {
  // Trailer body
  ctx.fillStyle = color;
  roundRect(ctx, x, y + h * 0.2, w, h * 0.75, 4);
  ctx.fill();

  // Cab
  ctx.fillStyle = accent;
  roundRect(ctx, x + w * 0.1, y, w * 0.8, h * 0.3, 4);
  ctx.fill();

  // Cab window
  ctx.fillStyle = "rgba(180,220,255,0.7)";
  ctx.fillRect(x + w * 0.2, y + 3, w * 0.6, h * 0.18);

  // Side stripe
  ctx.fillStyle = "#ffffff33";
  ctx.fillRect(x + 4, y + h * 0.35, w - 8, h * 0.08);

  // Headlights
  ctx.fillStyle = "#ffffcc";
  ctx.fillRect(x + 4, y + h - 6, 8, 4);
  ctx.fillRect(x + w - 12, y + h - 6, 8, 4);
}

function drawBus(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  accent: string,
) {
  // Main body
  ctx.fillStyle = color;
  roundRect(ctx, x, y, w, h, 5);
  ctx.fill();

  // Windows row
  ctx.fillStyle = "rgba(180,220,255,0.5)";
  const winCount = 3;
  const winW = (w - 10) / winCount - 4;
  const winH = h * 0.2;
  const winY = y + h * 0.15;
  for (let i = 0; i < winCount; i++) {
    const wx = x + 5 + i * ((w - 10) / winCount);
    ctx.fillRect(wx, winY, winW, winH);
  }

  // Stripe
  ctx.fillStyle = accent;
  ctx.fillRect(x, y + h * 0.55, w, h * 0.08);

  // Headlights
  ctx.fillStyle = "#ffffcc";
  ctx.fillRect(x + 4, y + h - 8, 10, 5);
  ctx.fillRect(x + w - 14, y + h - 8, 10, 5);
}

function drawSUV(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  accent: string,
) {
  // Body
  ctx.fillStyle = color;
  roundRect(ctx, x, y, w, h, 5);
  ctx.fill();

  // Roof rack
  ctx.fillStyle = "#333333";
  ctx.fillRect(x + w * 0.15, y + 2, w * 0.7, 4);

  // Roof glass
  ctx.fillStyle = "rgba(150,200,255,0.6)";
  roundRect(ctx, x + w * 0.1, y + h * 0.1, w * 0.8, h * 0.3, 3);
  ctx.fill();

  // Lower accent stripe
  ctx.fillStyle = accent;
  ctx.fillRect(x + 2, y + h * 0.72, w - 4, h * 0.06);

  // Headlights
  ctx.fillStyle = "#ffffcc";
  ctx.fillRect(x + 4, y + h - 8, 10, 5);
  ctx.fillRect(x + w - 14, y + h - 8, 10, 5);

  // Taillights
  ctx.fillStyle = "#ff4444";
  ctx.fillRect(x + 3, y + 2, 10, 4);
  ctx.fillRect(x + w - 13, y + 2, 10, 4);
}

// ─── Player Bike ─────────────────────────────────────────────────────────────

export function drawPlayerBike(
  ctx: CanvasRenderingContext2D,
  player: PlayerBike,
  bike: BikeDefinition,
  frameCount: number,
) {
  const { x, y, width: w, height: h, invincible } = player;

  // Invincibility flicker
  if (invincible && Math.floor(frameCount / 4) % 2 === 0) {
    ctx.restore();
    return;
  }

  ctx.save();

  // Slight tilt based on lateral movement
  const tiltAngle = player.lateralSpeed * 0.008;
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tiltAngle);
  ctx.translate(-(x + w / 2), -(y + h / 2));

  drawBikeShape(ctx, x, y, w, h, bike, frameCount);

  // Speed lines effect at high speed
  if (player.speed > 6) {
    drawSpeedLines(ctx, x, y, w, h, player.speed);
  }

  ctx.restore();
}

function drawBikeShape(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  bike: BikeDefinition,
  frameCount: number,
) {
  const color = bike.color;
  const accent = bike.accentColor;

  // Wheels (back at top, front at bottom since moving forward)
  ctx.fillStyle = "#222222";
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h * 0.1, w * 0.25, h * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h * 0.92, w * 0.22, h * 0.07, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wheel rim highlights
  ctx.strokeStyle = "#555555";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h * 0.1, w * 0.15, h * 0.05, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h * 0.92, w * 0.13, h * 0.04, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Main body frame
  ctx.fillStyle = color;
  const bodyPath = new Path2D();
  bodyPath.moveTo(x + w * 0.3, y + h * 0.15);
  bodyPath.lineTo(x + w * 0.7, y + h * 0.15);
  bodyPath.lineTo(x + w * 0.8, y + h * 0.55);
  bodyPath.lineTo(x + w * 0.65, y + h * 0.88);
  bodyPath.lineTo(x + w * 0.35, y + h * 0.88);
  bodyPath.lineTo(x + w * 0.2, y + h * 0.55);
  bodyPath.closePath();
  ctx.fill(bodyPath);

  // Gas tank / fuel cell
  ctx.fillStyle = accent;
  roundRect(ctx, x + w * 0.25, y + h * 0.28, w * 0.5, h * 0.2, 4);
  ctx.fill();

  // Fairing / windscreen
  ctx.fillStyle = "rgba(180,230,255,0.6)";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.35, y + h * 0.16);
  ctx.lineTo(x + w * 0.65, y + h * 0.16);
  ctx.lineTo(x + w * 0.62, y + h * 0.27);
  ctx.lineTo(x + w * 0.38, y + h * 0.27);
  ctx.closePath();
  ctx.fill();

  // Rider silhouette
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  // Body
  ctx.ellipse(x + w * 0.5, y + h * 0.42, w * 0.12, h * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Helmet
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h * 0.3, w * 0.11, h * 0.09, 0, 0, Math.PI * 2);
  ctx.fill();
  // Visor
  ctx.fillStyle = "rgba(100,200,255,0.7)";
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h * 0.29, w * 0.08, h * 0.04, 0, 0, Math.PI * 2);
  ctx.fill();

  // Handlebars
  ctx.strokeStyle = "#333333";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.2, y + h * 0.38);
  ctx.lineTo(x + w * 0.8, y + h * 0.38);
  ctx.stroke();

  // Exhaust pipes
  ctx.strokeStyle = "#888888";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.22, y + h * 0.55);
  ctx.lineTo(x + w * 0.18, y + h * 0.8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + w * 0.78, y + h * 0.55);
  ctx.lineTo(x + w * 0.82, y + h * 0.8);
  ctx.stroke();

  // Headlight glow
  const glowIntensity = 0.5 + 0.2 * Math.sin(frameCount * 0.1);
  ctx.shadowColor = color;
  ctx.shadowBlur = 10 * glowIntensity;
  ctx.fillStyle = "#ffffdd";
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h * 0.88, w * 0.08, h * 0.03, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

function drawSpeedLines(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  speed: number,
) {
  const alpha = Math.min((speed - 6) / 4, 1) * 0.5;
  ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
  ctx.lineWidth = 1;
  const count = 3;
  for (let i = 0; i < count; i++) {
    const lx = x - 10 - i * 5 + (i % 2) * w * 1.2;
    const len = 15 + speed * 3;
    ctx.beginPath();
    ctx.moveTo(lx, y + h * 0.4 + i * 8);
    ctx.lineTo(lx, y + h * 0.4 + i * 8 + len);
    ctx.stroke();
  }
}

// ─── Particles ───────────────────────────────────────────────────────────────

export function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  const alpha = p.life / p.maxLife;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radius * alpha, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

// ─── HUD ────────────────────────────────────────────────────────────────────

export function drawHUD(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  canvasWidth: number,
  canvasHeight: number,
) {
  const { score, speedMultiplier, player, currentLevel, levelUpFlash } = state;

  // Semi-transparent HUD background bars
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(0, 0, canvasWidth, 48);

  // Score (top left)
  ctx.fillStyle = "#ffffff";
  ctx.font = 'bold 22px "Cabinet Grotesk", monospace';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`${Math.floor(score).toLocaleString()}`, 14, 24);

  ctx.fillStyle = "#aaaaaa";
  ctx.font = "12px monospace";
  ctx.fillText("SCORE", 14, 40);

  // Multiplier badge (top right area)
  const multiplierText = `×${speedMultiplier.toFixed(1)}`;
  ctx.font = "bold 18px monospace";
  ctx.textAlign = "right";
  ctx.fillStyle =
    speedMultiplier >= 3
      ? "#ff4444"
      : speedMultiplier >= 2
        ? "#ffaa00"
        : "#00d4ff";
  ctx.fillText(multiplierText, canvasWidth - 14, 20);

  ctx.fillStyle = "#aaaaaa";
  ctx.font = "11px monospace";
  ctx.fillText("MULTIPLIER", canvasWidth - 14, 38);

  // Current level name (bottom right)
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(0, canvasHeight - 36, canvasWidth, 36);

  ctx.fillStyle = currentLevel.neonAccent;
  ctx.font = "bold 14px monospace";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText(
    currentLevel.name.toUpperCase(),
    canvasWidth - 14,
    canvasHeight - 18,
  );

  // Lives (bottom left)
  drawLives(ctx, player.lives, 14, canvasHeight - 18);

  // Level up flash
  if (levelUpFlash > 0) {
    const alpha = Math.min(levelUpFlash / 60, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = currentLevel.neonAccent;
    ctx.font = "bold 36px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = currentLevel.neonAccent;
    ctx.shadowBlur = 20;
    ctx.fillText(
      `LEVEL ${currentLevel.id}: ${currentLevel.name.toUpperCase()}!`,
      canvasWidth / 2,
      100,
    );
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
}

function drawLives(
  ctx: CanvasRenderingContext2D,
  lives: number,
  startX: number,
  y: number,
) {
  ctx.fillStyle = "#ff4444";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = "16px sans-serif";

  for (let i = 0; i < 3; i++) {
    const alpha = i < lives ? 1 : 0.25;
    ctx.globalAlpha = alpha;
    // Simple mini-bike icon using shapes
    const bx = startX + i * 22;
    ctx.fillStyle = i < lives ? "#00d4ff" : "#444444";
    ctx.fillRect(bx, y - 5, 16, 10);
    ctx.fillStyle = "#1a1a1a";
    ctx.beginPath();
    ctx.arc(bx + 3, y + 5, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(bx + 13, y + 5, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// ─── Pause Overlay ───────────────────────────────────────────────────────────

export function drawPauseOverlay(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
) {
  ctx.fillStyle = "rgba(0,0,0,0.7)";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 48px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#00d4ff";
  ctx.shadowBlur = 20;
  ctx.fillText("PAUSED", canvasWidth / 2, canvasHeight * 0.35);
  ctx.shadowBlur = 0;
}

// ─── Mini bike for bike select ───────────────────────────────────────────────

export function drawBikePreview(
  ctx: CanvasRenderingContext2D,
  bike: BikeDefinition,
  cx: number,
  cy: number,
  size: number,
) {
  const w = size * 0.6;
  const h = size;
  const x = cx - w / 2;
  const y = cy - h / 2;
  drawBikeShape(ctx, x, y, w, h, bike, 0);
}

// ─── Utility ─────────────────────────────────────────────────────────────────

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
