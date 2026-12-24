/* ---------- Leaderboards ---------- */
export const BOARD_PRIZES = [
  2_500_000, 1_500_000, 1_000_000, 500_000, 500_000, 100_000, 100_000, 100_000, 100_000, 100_000,
] as const;
export const BOARD_POOL = BOARD_PRIZES.reduce((sum, prize) => sum + prize, 0);
export const prizeForPosition = (position: number) => BOARD_PRIZES[position - 1] ?? 0;
export const BOARD_GAMES = [
  { id: "teen-patti", name: "Teen Patti", need: "Win 1 hand of Teen Patti" },
  { id: "rummy", name: "Rummy", need: "Win 1 Rummy game" },
  { id: "poker", name: "Poker", need: "Win 1 Poker hand" },
] as const;
export type BoardGameId = (typeof BOARD_GAMES)[number]["id"];

/* ---------- Friend rankings ---------- */
export type WeekStats = { chips: number; hands: number; pot: number };
/** Sample weekly numbers for a friend; the same friend always gets the same numbers. */
export function friendWeekStats(id: string): WeekStats {
  let seed = 7;
  for (const ch of id) seed = (seed * 33 + ch.charCodeAt(0)) % 9973;
  return {
    chips: (seed % 90) * 40_000 + 120_000,
    hands: (seed % 23) + 2,
    pot: (seed % 37) * 9_000 + 24_000,
  };
}

export { formatCountdown, msToWeekEnd } from "@/lib/rewards";
