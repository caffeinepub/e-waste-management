import { Zap } from "lucide-react";
import { motion } from "motion/react";
import React, { useEffect, useRef } from "react";

interface TitleScreenProps {
  onPlay: () => void;
  onSelectBike: () => void;
  bestScore: number;
}

export default function TitleScreen({
  onPlay,
  onSelectBike,
  bestScore,
}: TitleScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const offsetRef = useRef(0);
  const animRef = useRef<number>(0);

  // Animated road background on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      if (!ctx || !canvas) return;
      const w = canvas.width;
      const h = canvas.height;

      // Background
      ctx.fillStyle = "#0a0010";
      ctx.fillRect(0, 0, w, h);

      // Road
      const roadL = w * 0.2;
      const roadR = w * 0.8;
      ctx.fillStyle = "#120018";
      ctx.fillRect(roadL, 0, roadR - roadL, h);

      // Road edges
      ctx.strokeStyle = "#ff00ff44";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#ff00ff";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(roadL, 0);
      ctx.lineTo(roadL, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(roadR, 0);
      ctx.lineTo(roadR, h);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Scrolling lane dashes
      const dashLen = 50;
      const gap = 35;
      const pattern = dashLen + gap;
      const laneW = (roadR - roadL) / 3;
      ctx.strokeStyle = "#ff00ff66";
      ctx.lineWidth = 2;
      ctx.setLineDash([dashLen, gap]);

      for (let lane = 1; lane < 3; lane++) {
        const x = roadL + laneW * lane;
        const startY = (offsetRef.current % pattern) - gap;
        ctx.shadowColor = "#ff00ff";
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.moveTo(x, startY);
        ctx.lineTo(x, h + pattern);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      ctx.setLineDash([]);

      // Scrolling neon traffic shapes for atmosphere
      const trafficPositions = [
        {
          x: roadL + laneW * 0.5,
          y: ((offsetRef.current * 0.7 + 100) % (h + 200)) - 100,
          w: 36,
          h: 64,
        },
        {
          x: roadL + laneW * 1.5,
          y: ((offsetRef.current * 0.5 + 300) % (h + 200)) - 100,
          w: 40,
          h: 72,
        },
        {
          x: roadL + laneW * 2.5,
          y: ((offsetRef.current * 0.6 + 200) % (h + 200)) - 100,
          w: 36,
          h: 64,
        },
      ];

      const colors = ["#e74c3caa", "#3498dbaa", "#2ecc71aa"];
      trafficPositions.forEach((t, i) => {
        ctx.fillStyle = colors[i];
        ctx.shadowColor = colors[i];
        ctx.shadowBlur = 8;
        ctx.fillRect(t.x - t.w / 2, t.y, t.w, t.h);
        ctx.shadowBlur = 0;
      });

      offsetRef.current += 3;
      frameRef.current++;
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center">
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-4">
        {/* Logo */}
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 14, stiffness: 100 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Zap
              className="w-10 h-10 text-cyan-400"
              style={{ filter: "drop-shadow(0 0 10px #00d4ff)" }}
            />
            <h1
              className="text-6xl md:text-8xl font-black tracking-tight text-white"
              style={{
                textShadow: "0 0 40px #00d4ff, 0 0 80px #00d4ff44",
                fontFamily: "monospace",
                letterSpacing: "-0.02em",
              }}
            >
              Racing
              <span
                style={{ color: "#00d4ff", textShadow: "0 0 30px #00d4ff" }}
              >
                {" "}
                Moto
              </span>
              <span
                className="text-4xl md:text-5xl align-super"
                style={{ color: "#ff00ff", textShadow: "0 0 20px #ff00ff" }}
              >
                +
              </span>
            </h1>
          </div>
          <p
            className="text-sm md:text-base tracking-[0.4em] uppercase text-cyan-300/70 font-mono"
            style={{ textShadow: "0 0 10px #00d4ff44" }}
          >
            6 Bikes · 5 Levels · Endless Rush
          </p>
        </motion.div>

        {/* Best Score */}
        {bestScore > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <p className="text-xs text-gray-500 font-mono tracking-widest uppercase mb-1">
              Best Score
            </p>
            <p
              className="text-3xl font-bold font-mono"
              style={{ color: "#ffaa00", textShadow: "0 0 15px #ffaa0066" }}
            >
              {Math.floor(bestScore).toLocaleString()}
            </p>
          </motion.div>
        )}

        {/* Buttons */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", damping: 14 }}
          className="flex flex-col items-center gap-4 w-full max-w-xs"
        >
          <button
            type="button"
            data-ocid="title.play_button"
            onClick={onPlay}
            className="w-full py-4 text-xl font-black tracking-widest font-mono uppercase rounded-2xl transition-all duration-200 relative overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #00d4ff, #0099cc)",
              color: "#000000",
              boxShadow: "0 0 30px #00d4ff66, 0 4px 24px rgba(0,0,0,0.5)",
            }}
          >
            <span className="relative z-10">▶ PLAY</span>
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-200" />
          </button>

          <button
            type="button"
            data-ocid="title.bike_select_button"
            onClick={onSelectBike}
            className="w-full py-3 text-base font-bold tracking-widest font-mono uppercase rounded-2xl transition-all duration-200"
            style={{
              background: "transparent",
              color: "#00d4ff",
              border: "2px solid #00d4ff55",
              boxShadow: "0 0 15px #00d4ff22",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#00d4ff";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 20px #00d4ff44";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#00d4ff55";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 15px #00d4ff22";
            }}
          >
            🏍 SELECT BIKE
          </button>
        </motion.div>

        {/* Controls hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <p className="text-xs text-gray-600 font-mono tracking-wider">
            ← → Move &nbsp;·&nbsp; ↑ / Space Accelerate &nbsp;·&nbsp; P Pause
          </p>
          <p className="text-xs text-gray-700 font-mono tracking-wider mt-1">
            Touch: tap left/right halves · hold to accelerate
          </p>
        </motion.div>
      </div>
    </div>
  );
}
