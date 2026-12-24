/** Rules and sample data for rewards, challenges, leaderboards, lucky cards, the bazaar and referrals. */

/* ---------- Time ---------- */
export const dayKey = (date: Date) =>
  `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

export function msToMidnight(now: number): number {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime() - now;
}
/** Time left until Monday 00:00, when weekly rankings start over. */
export function msToWeekEnd(now: number): number {
  const next = new Date(now);
  const daysAhead = (8 - next.getDay()) % 7 || 7;
  next.setDate(next.getDate() + daysAhead);
  next.setHours(0, 0, 0, 0);
  return next.getTime() - now;
}
/** 93784000 -> "1d 2h", 52260000 -> "14h 31m", 125000 -> "2m 05s". */
export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86_400);
  const h = Math.floor((total % 86_400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}

/* ---------- Bazaar ---------- */
export const TRIAL_MS = 2 * 86_400_000;
export type ShopOffer = { price?: number; level?: number; trialVideos?: number };
export type ItemState = "equipped" | "owned" | "trial" | "locked" | "for-sale";
export function itemState(opts: {
  owned: boolean;
  equipped: boolean;
  trialUntil: number | undefined;
  now: number;
  offer: ShopOffer | undefined;
  level: number;
}): ItemState {
  const usable = opts.owned || (opts.trialUntil !== undefined && opts.trialUntil > opts.now);
  if (usable && opts.equipped) return "equipped";
  if (opts.owned) return "owned";
  if (usable) return "trial";
  if ((opts.offer?.level ?? 0) > opts.level) return "locked";
  return "for-sale";
}
