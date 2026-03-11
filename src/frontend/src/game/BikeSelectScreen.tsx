import { Check, ChevronLeft, Lock } from "lucide-react";
import { motion } from "motion/react";
import React, { useRef, useEffect } from "react";
import { BIKES } from "./bikes";
import { drawBikePreview } from "./renderer";
import type { BikeDefinition } from "./types";

interface BikeSelectScreenProps {
  selectedBikeId: string;
  unlockedBikes: string[];
  bestScore: number;
  onSelect: (id: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}

// Mini canvas for bike preview
function BikeCanvas({ bike }: { bike: BikeDefinition }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBikePreview(ctx, bike, canvas.width / 2, canvas.height / 2, 70);
  }, [bike]);

  return (
    <canvas ref={canvasRef} width={80} height={100} className="block mx-auto" />
  );
}

const ocidList = [
  "bike_select.item.1",
  "bike_select.item.2",
  "bike_select.item.3",
  "bike_select.item.4",
  "bike_select.item.5",
  "bike_select.item.6",
  "bike_select.item.7",
  "bike_select.item.8",
  "bike_select.item.9",
  "bike_select.item.10",
];

export default function BikeSelectScreen({
  selectedBikeId,
  unlockedBikes,
  bestScore,
  onSelect,
  onConfirm,
  onBack,
}: BikeSelectScreenProps) {
  const selectedBike = BIKES.find((b) => b.id === selectedBikeId) || BIKES[0];

  return (
    <div
      className="relative w-full h-full overflow-auto flex flex-col"
      style={{
        background: "linear-gradient(180deg, #0a0010 0%, #120018 100%)",
      }}
    >
      {/* Header */}
      <div
        className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 border-b border-purple-900/50"
        style={{
          background: "rgba(10,0,16,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-mono text-sm transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        <h2
          className="text-xl font-black font-mono tracking-widest text-white"
          style={{ textShadow: "0 0 15px #00d4ff44" }}
        >
          SELECT BIKE
        </h2>
        <p className="text-xs font-mono text-gray-500">
          Best:{" "}
          <span className="text-yellow-400">
            {Math.floor(bestScore).toLocaleString()}
          </span>
        </p>
      </div>

      {/* Bike grid */}
      <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-3 p-4">
        {BIKES.map((bike, index) => {
          const isUnlocked =
            unlockedBikes.includes(bike.id) || bike.unlockScore === 0;
          const isSelected = bike.id === selectedBikeId;
          const canUnlock = bestScore >= bike.unlockScore;

          return (
            <motion.div
              key={bike.id}
              data-ocid={ocidList[index]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              onClick={() => isUnlocked && onSelect(bike.id)}
              className={`
                relative rounded-2xl p-3 cursor-pointer transition-all duration-200 border
                ${
                  isSelected
                    ? "border-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.4)]"
                    : isUnlocked
                      ? "border-white/10 hover:border-white/30"
                      : "border-white/5 opacity-60"
                }
              `}
              style={{
                background: isSelected
                  ? `linear-gradient(135deg, ${bike.color}22, ${bike.color}11)`
                  : "rgba(255,255,255,0.04)",
              }}
            >
              {/* Selected checkmark */}
              {isSelected && (
                <div
                  className="absolute top-2 right-2 rounded-full p-0.5"
                  style={{ background: bike.color }}
                >
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}

              {/* Lock icon */}
              {!isUnlocked && (
                <div className="absolute top-2 right-2 text-gray-600">
                  <Lock className="w-4 h-4" />
                </div>
              )}

              {/* Bike canvas */}
              <div className="flex justify-center mb-2">
                <BikeCanvas bike={bike} />
              </div>

              {/* Name */}
              <p
                className="text-center text-sm font-bold font-mono tracking-wide"
                style={{ color: isUnlocked ? bike.color : "#666" }}
              >
                {bike.name}
              </p>

              {/* Stats or lock info */}
              {isUnlocked ? (
                <div className="mt-2 space-y-1">
                  <StatBar
                    label="SPD"
                    value={bike.speed}
                    max={10}
                    color={bike.color}
                  />
                  <StatBar
                    label="ACC"
                    value={bike.accel}
                    max={10}
                    color={bike.accentColor}
                  />
                  <StatBar
                    label="HND"
                    value={bike.handling}
                    max={10}
                    color="#888888"
                  />
                </div>
              ) : (
                <div className="mt-2 text-center">
                  <p className="text-xs text-gray-600 font-mono">
                    {canUnlock
                      ? "✓ Can unlock!"
                      : `${bike.unlockScore.toLocaleString()} pts`}
                  </p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Selected bike info bar + confirm */}
      <div
        className="sticky bottom-0 border-t border-purple-900/50 p-4 flex items-center gap-4"
        style={{
          background: "rgba(10,0,16,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold font-mono text-sm">
            {selectedBike.name}
          </p>
          <p className="text-gray-500 text-xs font-mono truncate">
            {selectedBike.description}
          </p>
        </div>
        <button
          type="button"
          data-ocid="bike_select.confirm_button"
          onClick={onConfirm}
          className="flex-shrink-0 py-3 px-6 font-black font-mono tracking-widest uppercase text-base rounded-2xl transition-all"
          style={{
            background: "linear-gradient(135deg, #00d4ff, #0099cc)",
            color: "#000",
            boxShadow: "0 0 20px #00d4ff44",
          }}
        >
          ▶ RACE!
        </button>
      </div>
    </div>
  );
}

function StatBar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-600 font-mono w-8 flex-shrink-0">
        {label}
      </span>
      <div className="flex-1 bg-white/5 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${(value / max) * 100}%`,
            background: color,
            boxShadow: `0 0 4px ${color}`,
          }}
        />
      </div>
      <span className="text-xs text-gray-600 font-mono w-4 text-right">
        {value}
      </span>
    </div>
  );
}
