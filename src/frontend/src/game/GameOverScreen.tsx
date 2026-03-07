import { Bike, RotateCcw, Star, Trophy, Unlock } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { BIKES } from "./bikes";
import { LEVELS } from "./levels";

interface GameOverScreenProps {
  score: number;
  bestScore: number;
  onPlayAgain: () => void;
  onChangeBike: () => void;
  unlockedBikes: string[];
  previousUnlocked: string[];
}

export default function GameOverScreen({
  score,
  bestScore,
  onPlayAgain,
  onChangeBike,
  unlockedBikes,
  previousUnlocked,
}: GameOverScreenProps) {
  const isNewBest = score >= bestScore;

  // Newly unlocked bikes (weren't unlocked before, now are)
  const newlyUnlockedBikes = BIKES.filter(
    (b) =>
      b.unlockScore > 0 &&
      !previousUnlocked.includes(b.id) &&
      unlockedBikes.includes(b.id),
  );

  // Which levels are now accessible (used in level progress display)
  const _accessibleLevels = LEVELS.filter((l) => bestScore >= l.unlockScore);

  return (
    <div
      className="relative w-full h-full overflow-auto flex flex-col items-center justify-center px-4 py-8"
      style={{ background: "linear-gradient(180deg, #0a0010 0%, #000 100%)" }}
    >
      {/* Decorative particles / glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(0,212,255,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-6">
        {/* Game Over title */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 10, stiffness: 80 }}
          className="text-center"
        >
          <h1
            className="text-5xl font-black font-mono tracking-wider"
            style={{
              color: "#ff4444",
              textShadow: "0 0 40px #ff444466, 0 0 80px #ff444422",
            }}
          >
            GAME
          </h1>
          <h1
            className="text-5xl font-black font-mono tracking-wider"
            style={{
              color: "#ff4444",
              textShadow: "0 0 40px #ff444466",
            }}
          >
            OVER
          </h1>
        </motion.div>

        {/* Score panel */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full rounded-2xl border border-white/10 p-5 text-center"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <p className="text-xs text-gray-500 font-mono tracking-widest uppercase mb-1">
            Final Score
          </p>
          <p
            className="text-5xl font-black font-mono"
            style={{
              color: isNewBest ? "#ffaa00" : "#ffffff",
              textShadow: isNewBest ? "0 0 20px #ffaa0066" : "none",
            }}
          >
            {Math.floor(score).toLocaleString()}
          </p>

          {isNewBest && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="mt-2 flex items-center justify-center gap-2"
            >
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-yellow-400 font-bold font-mono text-sm tracking-widest">
                NEW BEST!
              </span>
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            </motion.div>
          )}

          {!isNewBest && (
            <div className="mt-2 flex items-center justify-center gap-2 text-gray-500">
              <Trophy className="w-4 h-4" />
              <span className="font-mono text-sm">
                Best: {Math.floor(bestScore).toLocaleString()}
              </span>
            </div>
          )}
        </motion.div>

        {/* Newly unlocked bikes */}
        {newlyUnlockedBikes.length > 0 && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full rounded-2xl border border-cyan-500/30 p-4"
            style={{ background: "rgba(0,212,255,0.05)" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Unlock className="w-4 h-4 text-cyan-400" />
              <p className="text-xs text-cyan-400 font-mono tracking-widest uppercase font-bold">
                Bikes Unlocked!
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {newlyUnlockedBikes.map((bike) => (
                <span
                  key={bike.id}
                  className="text-xs font-bold font-mono px-2 py-1 rounded-lg"
                  style={{
                    background: `${bike.color}33`,
                    color: bike.color,
                    border: `1px solid ${bike.color}55`,
                  }}
                >
                  {bike.name}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Level progress */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full"
        >
          <p className="text-xs text-gray-600 font-mono tracking-widest uppercase mb-2">
            Level Progress
          </p>
          <div className="flex gap-2">
            {LEVELS.map((level) => {
              const accessible = bestScore >= level.unlockScore;
              return (
                <div
                  key={level.id}
                  className="flex-1 py-1.5 rounded-lg text-center text-xs font-mono font-bold"
                  style={{
                    background: accessible
                      ? `${level.neonAccent}22`
                      : "rgba(255,255,255,0.03)",
                    color: accessible ? level.neonAccent : "#333",
                    border: `1px solid ${accessible ? `${level.neonAccent}55` : "#ffffff0a"}`,
                  }}
                >
                  {level.id}
                </div>
              );
            })}
          </div>
          <div className="flex gap-2 mt-1">
            {LEVELS.map((level) => (
              <div key={level.id} className="flex-1 text-center">
                <span
                  className="text-xs text-gray-700 font-mono"
                  style={{ fontSize: "9px" }}
                >
                  {level.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="w-full flex flex-col gap-3"
        >
          <button
            type="button"
            data-ocid="gameover.play_again_button"
            onClick={onPlayAgain}
            className="w-full py-4 font-black font-mono tracking-widest uppercase text-lg rounded-2xl transition-all flex items-center justify-center gap-2"
            style={{
              background: "linear-gradient(135deg, #00d4ff, #0099cc)",
              color: "#000",
              boxShadow: "0 0 25px #00d4ff44",
            }}
          >
            <RotateCcw className="w-5 h-5" />
            PLAY AGAIN
          </button>

          <button
            type="button"
            data-ocid="gameover.change_bike_button"
            onClick={onChangeBike}
            className="w-full py-3 font-bold font-mono tracking-widest uppercase text-base rounded-2xl transition-all flex items-center justify-center gap-2"
            style={{
              background: "transparent",
              color: "#00d4ff",
              border: "2px solid #00d4ff44",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#00d4ff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "#00d4ff44";
            }}
          >
            <Bike className="w-5 h-5" />
            CHANGE BIKE
          </button>
        </motion.div>

        {/* Tip */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xs text-gray-700 font-mono text-center"
        >
          Keep racing to unlock faster bikes and new environments!
        </motion.p>
      </div>
    </div>
  );
}
