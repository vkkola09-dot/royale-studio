/* ---------- Daily Bonus ---------- */
export const DAILY_REWARDS = [
  50_000, 75_000, 100_000, 150_000, 200_000, 300_000, 1_000_000,
] as const;
export type DayState = "claimed" | "available" | "missed" | "locked";

/** State of one day in the 7-day login week. `today` and `index` count from 0. */
export function dayState(index: number, today: number, claimedDays: readonly number[]): DayState {
  const claimed = claimedDays.includes(index);
  if (index < today) return claimed ? "claimed" : "missed";
  if (index === today) return claimed ? "claimed" : "available";
  return "locked";
}
/** Consecutive claimed days ending today, or yesterday when today is still unclaimed. */
export function streakLength(today: number, claimedDays: readonly number[]): number {
  let day = claimedDays.includes(today) ? today : today - 1;
  let streak = 0;
  while (day >= 0 && claimedDays.includes(day)) {
    streak += 1;
    day -= 1;
  }
  return streak;
}

export const SEASON_DAYS = 20;
export const SEASON_CHESTS = [
  { day: 5, chips: 500_000, name: "Pearl Chest" },
  { day: 12, chips: 2_500_000, name: "Palace Chest" },
  { day: 20, chips: 10_000_000, name: "Royal Chest" },
] as const;
export type ChestState = "locked" | "ready" | "opened";
export function chestState(day: number, logins: number, opened: readonly number[]): ChestState {
  if (opened.includes(day)) return "opened";
  return logins >= day ? "ready" : "locked";
}
