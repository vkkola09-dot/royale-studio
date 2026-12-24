/* ---------- Refer and win ---------- */
export const REFERRAL_TIERS = [
  { id: "bronze", name: "Bronze", friends: 1, chips: 2_500_000 },
  { id: "silver", name: "Silver", friends: 3, chips: 5_000_000 },
  { id: "gold", name: "Gold", friends: 5, chips: 10_000_000 },
] as const;
export type TierId = (typeof REFERRAL_TIERS)[number]["id"];
export const REFERRAL_GOAL = 5;
/** A short code that is always the same for one Player ID. */
export function referralCode(playerId: string): string {
  let hash = 0;
  for (const ch of playerId) hash = (hash * 31 + ch.charCodeAt(0)) % 1_679_616;
  return `STAR-${hash.toString(36).toUpperCase().padStart(4, "0")}`;
}
export const REFERRAL_HISTORY = [
  { id: "h1", name: "Sylva", avatar: 7, when: "2 days ago", status: "joined" },
  { id: "h2", name: "Neon", avatar: 1, when: "5 days ago", status: "joined" },
  { id: "h3", name: "Rowan", avatar: 4, when: "Yesterday", status: "pending" },
] as const;
