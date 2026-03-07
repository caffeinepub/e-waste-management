import { Home, Pause, Play, RotateCcw } from "lucide-react";
import React, { useRef, useEffect, useCallback, useState } from "react";
import { BIKES } from "./bikes";
import { LEVELS, getLevelForScore } from "./levels";
import {
  activateInvincibility,
  calculateScore,
  checkCollisions,
  createCollisionParticles,
  createInitialPlayer,
  getSpeedMultiplier,
  shouldSpawnVehicle,
  spawnVehicle,
  updateParticles,
  updatePlayer,
  updateVehicles,
} from "./physics";
import {
  drawBackground,
  drawHUD,
  drawParticle,
  drawPauseOverlay,
  drawPlayerBike,
  drawVehicle,
  getLaneCenter,
} from "./renderer";
import type { GameState, InputState, LevelDefinition } from "./types";

interface GameEngineProps {
  selectedBikeId: string;
  onGameOver: (score: number) => void;
  onQuit: () => void;
  initialScore?: number;
}

export default function GameEngine({
  selectedBikeId,
  onGameOver,
  onQuit,
}: GameEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState | null>(null);
  const inputRef = useRef<InputState>({
    left: false,
    right: false,
    accelerate: false,
  });
  const animFrameRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const gameOverFiredRef = useRef(false);

  const selectedBike = BIKES.find((b) => b.id === selectedBikeId) || BIKES[0];

  // Initialize game state
  const initState = useCallback(
    (canvas: HTMLCanvasElement): GameState => {
      const player = createInitialPlayer(canvas.width, canvas.height);
      // Place player at lane center
      player.x = getLaneCenter(1, canvas.width) - player.width / 2;

      return {
        screen: "game",
        selectedBike,
        currentLevel: LEVELS[0],
        player,
        vehicles: [],
        particles: [],
        score: 0,
        distance: 0,
        roadOffset: 0,
        spawnTimer: 0,
        speedMultiplier: 1,
        levelUpFlash: 0,
        paused: false,
        gameOver: false,
        frameCount: 0,
        vehicleIdCounter: 0,
        timeElapsed: 0,
      };
    },
    [selectedBike],
  );

  // Handle pause toggle
  const togglePause = useCallback(() => {
    setPaused((p) => {
      const next = !p;
      pausedRef.current = next;
      return next;
    });
  }, []);

  const handleRestart = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    gameOverFiredRef.current = false;
    stateRef.current = initState(canvas);
    setPaused(false);
    pausedRef.current = false;
  }, [initState]);

  // Main game loop
  const gameLoop = useCallback(
    (timestamp: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const state = stateRef.current;
      if (!canvas || !ctx || !state) {
        animFrameRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      const dt = Math.min((timestamp - lastTimeRef.current) / 16.67, 3); // cap at 3× frame
      lastTimeRef.current = timestamp;

      if (pausedRef.current) {
        // Just render pause overlay
        drawBackground(
          ctx,
          state.currentLevel,
          state.roadOffset,
          canvas.width,
          canvas.height,
        );
        for (const v of state.vehicles) drawVehicle(ctx, v);
        for (const p of state.particles) drawParticle(ctx, p);
        drawPlayerBike(ctx, state.player, selectedBike, state.frameCount);
        drawHUD(ctx, state, canvas.width, canvas.height);
        drawPauseOverlay(ctx, canvas.width, canvas.height);
        animFrameRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      // ── Update ──────────────────────────────────────────────────────────
      const input = inputRef.current;
      let {
        player,
        vehicles,
        particles,
        score,
        distance,
        roadOffset,
        spawnTimer,
        frameCount,
        vehicleIdCounter,
        levelUpFlash,
        currentLevel,
        timeElapsed,
      } = state;

      // Update player
      player = updatePlayer(player, input, selectedBike, canvas.width, dt);

      // Road scroll
      const scrollSpeed = (4 + player.speed) * dt;
      roadOffset = (roadOffset + scrollSpeed) % 10000;
      distance += scrollSpeed;

      // Update score & multiplier
      score = calculateScore(score, player.speed, dt);
      const speedMultiplier = getSpeedMultiplier(player.speed);

      // Gradually increase base speed over time
      timeElapsed += dt;
      const autoSpeedBoost = Math.min(timeElapsed * 0.002, 2);
      player = { ...player, speed: Math.max(player.speed, 2 + autoSpeedBoost) };

      // Check level transitions
      const newLevel: LevelDefinition = getLevelForScore(score);
      let newLevelUpFlash = levelUpFlash > 0 ? levelUpFlash - dt : 0;
      if (newLevel.id !== currentLevel.id) {
        newLevelUpFlash = 180; // show for 3 seconds
      }
      currentLevel = newLevel;

      // Spawn vehicles
      spawnTimer += dt;
      const newVehicles = [...vehicles];
      let newVehicleIdCounter = vehicleIdCounter;
      if (shouldSpawnVehicle(spawnTimer, currentLevel, player.speed)) {
        const v = spawnVehicle(
          { ...state, currentLevel, vehicleIdCounter: newVehicleIdCounter },
          canvas.width,
        );
        newVehicles.push(v);
        newVehicleIdCounter++;
        spawnTimer = 0;
      }

      // Update vehicle positions
      const updatedVehicles = updateVehicles(newVehicles, player.speed, dt);

      // Collision detection
      const hit = checkCollisions(player, updatedVehicles);
      let updatedParticles = updateParticles(particles);
      let updatedPlayer = player;

      if (hit && !player.invincible) {
        // Create explosion particles
        const cx = player.x + player.width / 2;
        const cy = player.y + player.height / 2;
        const boom = createCollisionParticles(cx, cy, "#ff4444");
        const boom2 = createCollisionParticles(cx, cy, "#ffaa00");
        updatedParticles = [...updatedParticles, ...boom, ...boom2];

        if (player.lives <= 1) {
          // Game over
          updatedPlayer = { ...player, lives: 0 };
          stateRef.current = {
            ...state,
            player: updatedPlayer,
            vehicles: updatedVehicles,
            particles: updatedParticles,
            score,
            distance,
            roadOffset,
            spawnTimer,
            speedMultiplier,
            frameCount: frameCount + 1,
            vehicleIdCounter: newVehicleIdCounter,
            levelUpFlash: newLevelUpFlash,
            currentLevel,
            timeElapsed,
            gameOver: true,
          };

          // Draw final frame
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          drawBackground(
            ctx,
            currentLevel,
            roadOffset,
            canvas.width,
            canvas.height,
          );
          for (const v of updatedVehicles) drawVehicle(ctx, v);
          for (const p of updatedParticles) drawParticle(ctx, p);
          drawPlayerBike(ctx, updatedPlayer, selectedBike, frameCount);
          drawHUD(ctx, stateRef.current, canvas.width, canvas.height);

          if (!gameOverFiredRef.current) {
            gameOverFiredRef.current = true;
            setTimeout(() => onGameOver(score), 800);
          }
          return; // stop loop
        }
        updatedPlayer = activateInvincibility(updatedPlayer);
      }

      // ── Write new state ──────────────────────────────────────────────────
      stateRef.current = {
        ...state,
        player: updatedPlayer,
        vehicles: updatedVehicles,
        particles: updatedParticles,
        score,
        distance,
        roadOffset,
        spawnTimer,
        speedMultiplier,
        frameCount: frameCount + 1,
        vehicleIdCounter: newVehicleIdCounter,
        levelUpFlash: newLevelUpFlash,
        currentLevel,
        timeElapsed,
      };

      // ── Draw ─────────────────────────────────────────────────────────────
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBackground(
        ctx,
        currentLevel,
        roadOffset,
        canvas.width,
        canvas.height,
      );
      for (const v of updatedVehicles) drawVehicle(ctx, v);
      for (const p of updatedParticles) drawParticle(ctx, p);
      drawPlayerBike(ctx, updatedPlayer, selectedBike, frameCount);
      drawHUD(ctx, stateRef.current, canvas.width, canvas.height);

      animFrameRef.current = requestAnimationFrame(gameLoop);
    },
    [selectedBike, onGameOver],
  );

  // Setup canvas and start loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      if (stateRef.current) {
        stateRef.current.player = createInitialPlayer(
          canvas.width,
          canvas.height,
        );
        stateRef.current.player.x =
          getLaneCenter(1, canvas.width) - stateRef.current.player.width / 2;
      }
    };

    resize();
    stateRef.current = initState(canvas);
    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(gameLoop);

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [initState, gameLoop]);

  // Keyboard controls
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === "ArrowLeft") inputRef.current.left = true;
      if (e.key === "ArrowRight") inputRef.current.right = true;
      if (e.key === "ArrowUp" || e.key === " ")
        inputRef.current.accelerate = true;
      if (e.key === "Escape" || e.key === "p" || e.key === "P") togglePause();
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") inputRef.current.left = false;
      if (e.key === "ArrowRight") inputRef.current.right = false;
      if (e.key === "ArrowUp" || e.key === " ")
        inputRef.current.accelerate = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [togglePause]);

  // Touch controls
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let touchAccel = false;

    const touchStart = (e: TouchEvent) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const half = canvas.width / 2;
        if (t.clientX < half) {
          inputRef.current.left = true;
        } else {
          inputRef.current.right = true;
        }
      }
      touchAccel = true;
      inputRef.current.accelerate = true;
    };

    const touchEnd = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 0) {
        inputRef.current.left = false;
        inputRef.current.right = false;
        inputRef.current.accelerate = false;
        touchAccel = false;
      }
    };

    const touchMove = (e: TouchEvent) => {
      e.preventDefault();
      inputRef.current.left = false;
      inputRef.current.right = false;
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        const half = canvas.width / 2;
        if (t.clientX < half) {
          inputRef.current.left = true;
        } else {
          inputRef.current.right = true;
        }
      }
      if (touchAccel) inputRef.current.accelerate = true;
    };

    canvas.addEventListener("touchstart", touchStart, { passive: false });
    canvas.addEventListener("touchend", touchEnd, { passive: false });
    canvas.addEventListener("touchmove", touchMove, { passive: false });

    return () => {
      canvas.removeEventListener("touchstart", touchStart);
      canvas.removeEventListener("touchend", touchEnd);
      canvas.removeEventListener("touchmove", touchMove);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      <canvas
        ref={canvasRef}
        data-ocid="game.canvas_target"
        className="block w-full h-full"
        tabIndex={0}
      />

      {/* Pause button */}
      <button
        type="button"
        data-ocid="game.pause_button"
        onClick={togglePause}
        className="absolute top-3 right-3 z-20 bg-black/60 hover:bg-black/80 text-white border border-white/20 rounded-full p-2 transition-all"
        style={{ fontSize: 0 }}
        aria-label="Pause"
      >
        {paused ? (
          <Play className="w-5 h-5 text-cyan-400" />
        ) : (
          <Pause className="w-5 h-5 text-white" />
        )}
      </button>

      {/* Pause menu overlay (React, not canvas) */}
      {paused && (
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="pointer-events-auto bg-black/80 border border-cyan-500/40 rounded-2xl p-8 flex flex-col gap-4 min-w-[220px] text-center">
            <h2 className="text-3xl font-bold text-white tracking-widest font-mono">
              PAUSED
            </h2>
            <button
              type="button"
              data-ocid="pause.resume_button"
              onClick={togglePause}
              className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-6 rounded-xl transition-all"
            >
              <Play className="w-4 h-4" />
              Resume
            </button>
            <button
              type="button"
              data-ocid="pause.restart_button"
              onClick={handleRestart}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-6 rounded-xl transition-all border border-white/20"
            >
              <RotateCcw className="w-4 h-4" />
              Restart
            </button>
            <button
              type="button"
              data-ocid="pause.quit_button"
              onClick={onQuit}
              className="flex items-center justify-center gap-2 bg-red-900/50 hover:bg-red-800/70 text-red-300 font-bold py-3 px-6 rounded-xl transition-all border border-red-500/30"
            >
              <Home className="w-4 h-4" />
              Quit
            </button>

            {/* Controls reminder */}
            <div className="mt-2 text-xs text-gray-500 font-mono text-left space-y-1">
              <p>← → Move bike</p>
              <p>↑ / Space Accelerate</p>
              <p>P / Esc Pause</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
