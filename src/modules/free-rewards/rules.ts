/* ---------- Free Rewards ---------- */
export const FREE_SLOTS = 20;
export const FREE_BASE = 20_000;
export const FREE_BONUS: Readonly<Record<number, number>> = {
  2: 80_000,
  5: 100_000,
  8: 120_000,
  12: 140_000,
  20: 260_000,
};
/** Chips for watching video number `slot` (1..20) today; milestone slots pay their bonus instead of the base. */
export function freeChipReward(slot: number): number {
  if (slot < 1 || slot > FREE_SLOTS) return 0;
  return FREE_BONUS[slot] ?? FREE_BASE;
}
