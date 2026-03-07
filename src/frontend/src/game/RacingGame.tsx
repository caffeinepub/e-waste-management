import React, { useState, useCallback, useEffect } from "react";
import BikeSelectScreen from "./BikeSelectScreen";
import GameEngine from "./GameEngine";
import GameOverScreen from "./GameOverScreen";
import TitleScreen from "./TitleScreen";
import { BIKES } from "./bikes";
import { loadStoredData, updateAfterGame } from "./storage";
import type { ScreenType } from "./types";
import type { StoredData } from "./types";

export default function RacingGame() {
  const [screen, setScreen] = useState<ScreenType>("title");
  const [selectedBikeId, setSelectedBikeId] = useState("street_rider");
  const [lastScore, setLastScore] = useState(0);
  const [storedData, setStoredData] = useState<StoredData>({
    bestScore: 0,
    unlockedBikes: ["street_rider"],
  });
  const [prevUnlocked, setPrevUnlocked] = useState<string[]>(["street_rider"]);

  // Load localStorage on mount
  useEffect(() => {
    const data = loadStoredData();
    setStoredData(data);
    // Default to best unlocked bike
    const bestBike = BIKES.slice()
      .reverse()
      .find((b) => data.unlockedBikes.includes(b.id));
    if (bestBike) setSelectedBikeId(bestBike.id);
  }, []);

  const handlePlay = useCallback(() => {
    setScreen("game");
  }, []);

  const handleSelectBike = useCallback(() => {
    setScreen("bikeSelect");
  }, []);

  const handleBikeConfirm = useCallback(() => {
    setScreen("game");
  }, []);

  const handleBikeBack = useCallback(() => {
    setScreen("title");
  }, []);

  const handleGameOver = useCallback(
    (score: number) => {
      setLastScore(score);
      setPrevUnlocked(storedData.unlockedBikes);
      const newData = updateAfterGame(score);
      setStoredData(newData);
      setScreen("gameover");
    },
    [storedData.unlockedBikes],
  );

  const handleQuit = useCallback(() => {
    setScreen("title");
  }, []);

  const handlePlayAgain = useCallback(() => {
    setScreen("game");
  }, []);

  const handleChangeBike = useCallback(() => {
    setScreen("bikeSelect");
  }, []);

  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{ background: "#000" }}
    >
      {screen === "title" && (
        <TitleScreen
          onPlay={handlePlay}
          onSelectBike={handleSelectBike}
          bestScore={storedData.bestScore}
        />
      )}

      {screen === "bikeSelect" && (
        <BikeSelectScreen
          selectedBikeId={selectedBikeId}
          unlockedBikes={storedData.unlockedBikes}
          bestScore={storedData.bestScore}
          onSelect={setSelectedBikeId}
          onConfirm={handleBikeConfirm}
          onBack={handleBikeBack}
        />
      )}

      {screen === "game" && (
        <GameEngine
          selectedBikeId={selectedBikeId}
          onGameOver={handleGameOver}
          onQuit={handleQuit}
        />
      )}

      {screen === "gameover" && (
        <GameOverScreen
          score={lastScore}
          bestScore={storedData.bestScore}
          onPlayAgain={handlePlayAgain}
          onChangeBike={handleChangeBike}
          unlockedBikes={storedData.unlockedBikes}
          previousUnlocked={prevUnlocked}
        />
      )}
    </div>
  );
}
