/* Global install counter — seeded by date, incremented by installs */
import { parseNonNegativeInt } from "./storage";

const SEED_DATE = new Date("2024-01-01").getTime();
const PACKAGES_PER_DAY = 4_271;
const STORAGE_KEY = "tdi-local-installs";

export function getGlobalCount(): number {
  const now = Date.now();
  const daysSinceSeed = Math.floor((now - SEED_DATE) / (1000 * 60 * 60 * 24));
  const baseCount = daysSinceSeed * PACKAGES_PER_DAY;

  const todayMs = now % (1000 * 60 * 60 * 24);
  const todayFraction = todayMs / (1000 * 60 * 60 * 24);
  const todayPackages = Math.floor(todayFraction * PACKAGES_PER_DAY);

  let localInstalls = 0;
  try {
    localInstalls = parseNonNegativeInt(localStorage.getItem(STORAGE_KEY));
  } catch {
    localInstalls = 0;
  }

  return baseCount + todayPackages + localInstalls;
}

export function incrementLocalCount(amount: number): void {
  const safeAmount = Number.isSafeInteger(amount) && amount > 0 ? amount : 0;
  if (safeAmount === 0) return;
  try {
    const current = parseNonNegativeInt(localStorage.getItem(STORAGE_KEY));
    localStorage.setItem(STORAGE_KEY, String(current + safeAmount));
  } catch {
    /* localStorage unavailable */
  }
}
