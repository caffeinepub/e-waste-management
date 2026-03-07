import { useEffect, useState } from "react";

interface HUDProps {
  timerRunning: boolean;
  startTime: number;
  checkpointPosition: [number, number, number];
}

export default function HUD({
  timerRunning,
  startTime,
  checkpointPosition: _checkpointPosition,
}: HUDProps) {
  const [displayTime, setDisplayTime] = useState("00:00");

  useEffect(() => {
    if (!timerRunning) return;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const minutes = Math.floor(elapsed / 60000);
      const seconds = Math.floor((elapsed % 60000) / 1000);
      setDisplayTime(
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`,
      );
    }, 100);

    return () => clearInterval(interval);
  }, [timerRunning, startTime]);

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none">
      <div className="bg-black/70 backdrop-blur-sm px-6 py-3 rounded-lg border-2 border-primary/50">
        <div className="text-center">
          <p className="text-xs text-gray-300 uppercase tracking-wider mb-1">
            Time
          </p>
          <p className="text-4xl font-bold text-white tabular-nums">
            {displayTime}
          </p>
        </div>
      </div>
    </div>
  );
}
