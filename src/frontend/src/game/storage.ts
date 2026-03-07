import { BIKES } from "./bikes";
import type { StoredData } from "./types";

const STORAGE_KEY = "racing_moto_plus";

export function loadStoredData(): StoredData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { bestScore: 0, unlockedBikes: ["street_rider"] };
    const parsed = JSON.parse(raw) as Partial<StoredData>;
    return {
      bestScore: typeof parsed.bestScore === "number" ? parsed.bestScore : 0,
      unlockedBikes: Array.isArray(parsed.unlockedBikes)
        ? parsed.unlockedBikes
        : ["street_rider"],
    };
  } catch {
    return { bestScore: 0, unlockedBikes: ["street_rider"] };
  }
}

export function saveStoredData(data: StoredData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage may be unavailable in some environments
  }
}

export function updateAfterGame(score: number): StoredData {
  const current = loadStoredData();
  const newBest = Math.max(current.bestScore, score);

  // Determine newly unlocked bikes based on best score
  const newUnlocked = BIKES.filter((b) => newBest >= b.unlockScore).map(
    (b) => b.id,
  );

  const data: StoredData = {
    bestScore: newBest,
    unlockedBikes: Array.from(
      new Set([...current.unlockedBikes, ...newUnlocked]),
    ),
  };
  saveStoredData(data);
  return data;
}
