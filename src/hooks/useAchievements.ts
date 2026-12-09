/* Achievement tracking system — persists to localStorage only after user action */
import { useState, useCallback, useRef, useEffect } from "react";
import { ACHIEVEMENTS, type Achievement } from "../data/packages";
import { playAchievementSound } from "../utils/sounds";
import { parseStoredAchievements } from "../utils/storage";

const STORAGE_KEY = "tdi-achievements";
const KNOWN_IDS = ACHIEVEMENTS.map((a) => a.id);

export function useAchievements() {
  const [unlocked, setUnlocked] = useState<string[]>(() => {
    try {
      return parseStoredAchievements(localStorage.getItem(STORAGE_KEY), KNOWN_IDS);
    } catch {
      return [];
    }
  });
  const unlockedRef = useRef(unlocked);

  useEffect(() => {
    unlockedRef.current = unlocked;
  }, [unlocked]);

  const [pending, setPending] = useState<Achievement[]>([]);

  /* Persist only when an achievement is unlocked — never on mount (§ 25 TDDDG) */
  const unlock = useCallback((id: string) => {
    if (unlockedRef.current.includes(id)) return;
    const achievement = ACHIEVEMENTS.find((a) => a.id === id);
    if (!achievement) return;

    const next = [...unlockedRef.current, id];
    unlockedRef.current = next;
    setUnlocked(next);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* localStorage unavailable */
    }
    setPending((prev) => [...prev, achievement]);
    playAchievementSound();
  }, []);

  const dismissPending = useCallback(() => {
    setPending((prev) => prev.slice(1));
  }, []);

  return {
    unlocked,
    pending,
    unlock,
    dismissPending,
    allAchievements: ACHIEVEMENTS,
  };
}
