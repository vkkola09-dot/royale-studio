/**
 * Sample player data for the menu screens. Every loader is async so a real
 * service can replace it later without touching the screens.
 */
export type NoticeKind = "reward" | "friend" | "event" | "system";
export type NoticeLink = "/wallet" | "/friends" | "/achievements" | "/rankings" | "/lobby";
export type Notice = {
  id: string;
  kind: NoticeKind;
  title: string;
  body: string;
  time: string;
  read: boolean;
  to: NoticeLink;
};

export type Txn = {
  id: string;
  label: string;
  currency: "chips" | "diamonds";
  amount: number;
  when: string;
};
export type RankRow = {
  id: string;
  avatar: number;
  name: string;
  chips: number;
  hands: number;
  pot: number;
};

export const PLAYER_ID = "1007276817297";
export const PLAYER_STATS = {
  handsPlayed: 36,
  handsWon: 14,
  biggestPot: 48_000,
  bestStreak: 3,
  xp: 340,
  xpGoal: 1000,
  weeklyGoal: 100,
} as const;

const wait = (ms = 420) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function loadNotices(): Promise<Notice[]> {
  await wait();
  return [
    {
      id: "n1",
      kind: "reward",
      title: "Daily reward is ready",
      body: "Your Day 1 chest is waiting in Daily Rewards.",
      time: "Just now",
      read: false,
      to: "/achievements",
    },
    {
      id: "n2",
      kind: "friend",
      title: "Cyra wants to be friends",
      body: "You have 2 friends in common.",
      time: "12m ago",
      read: false,
      to: "/friends",
    },
    {
      id: "n3",
      kind: "event",
      title: "Rummy leaderboard is live",
      body: "Win one Rummy game to join today's leaderboard.",
      time: "1h ago",
      read: false,
      to: "/rankings",
    },
    {
      id: "n4",
      kind: "reward",
      title: "Free Rewards refilled",
      body: "Watch a short video in the lobby for 10L chips.",
      time: "3h ago",
      read: true,
      to: "/lobby",
    },
    {
      id: "n5",
      kind: "system",
      title: "Welcome to Royale Studio",
      body: "Pick an avatar and take a seat under the aurora.",
      time: "Yesterday",
      read: true,
      to: "/lobby",
    },
  ];
}

export async function loadTransactions(): Promise<Txn[]> {
  await wait();
  return [
    { id: "t1", label: "Welcome bonus", currency: "chips", amount: 466_000, when: "Today" },
    { id: "t2", label: "Welcome diamonds", currency: "diamonds", amount: 1105, when: "Today" },
  ];
}

export async function loadRankings(): Promise<RankRow[]> {
  await wait();
  return [
    { id: "k1", avatar: 14, name: "Infernus", chips: 982_000_000, hands: 412, pot: 64_000_000 },
    { id: "k2", avatar: 2, name: "Mystic", chips: 754_000_000, hands: 455, pot: 38_000_000 },
    { id: "k3", avatar: 6, name: "Dario", chips: 611_000_000, hands: 301, pot: 71_000_000 },
    { id: "k4", avatar: 10, name: "Elara", chips: 420_000_000, hands: 388, pot: 22_000_000 },
    { id: "k5", avatar: 3, name: "Bjorn", chips: 388_000_000, hands: 276, pot: 45_000_000 },
    { id: "k6", avatar: 12, name: "Volt", chips: 251_000_000, hands: 342, pot: 18_000_000 },
    { id: "k7", avatar: 9, name: "Leo", chips: 198_000_000, hands: 190, pot: 27_000_000 },
    { id: "k8", avatar: 0, name: "Ember", chips: 143_000_000, hands: 221, pot: 9_000_000 },
    { id: "k9", avatar: 13, name: "Cosmo", chips: 97_000_000, hands: 164, pot: 12_000_000 },
    { id: "k10", avatar: 5, name: "Cyra", chips: 61_000_000, hands: 133, pot: 6_000_000 },
  ];
}

export type RankMetric = "chips" | "hands" | "pot";

/** Leaderboard order: highest value of the chosen measure first. */
export function rankRows(rows: readonly RankRow[], metric: RankMetric, scale = 1): RankRow[] {
  return rows
    .map((row) => ({
      ...row,
      chips: Math.round(row.chips * scale),
      hands: Math.round(row.hands * scale),
      pot: Math.round(row.pot * Math.min(1, scale * 2)),
    }))
    .sort((a, b) => b[metric] - a[metric]);
}

/** Player names are 3 to 16 characters; returns the trimmed name or an error message. */
export function checkPlayerName(
  raw: string,
): { ok: true; name: string } | { ok: false; error: string } {
  const name = raw.trim().replace(/\s+/g, " ");
  if (name.length < 3) return { ok: false, error: "Use at least 3 characters." };
  if (name.length > 16) return { ok: false, error: "Use 16 characters or fewer." };
  if (!/^[\p{L}\p{N} _.-]+$/u.test(name))
    return { ok: false, error: "Use letters, numbers, spaces, dots or dashes." };
  return { ok: true, name };
}
