/* ---------- Challenges ---------- */
export const TASKS = [
  { id: "login", text: "Log in today", goal: 1, reward: { diamonds: 2 }, action: "collect" },
  { id: "win", text: "Win 3 rounds", goal: 3, reward: { chips: 3_000_000 }, action: "play" },
  {
    id: "watch",
    text: "Watch 3 reward videos",
    goal: 3,
    reward: { chips: 5_000_000 },
    action: "watch",
  },
] as const;
export type TaskId = (typeof TASKS)[number]["id"];
export const CHALLENGE_CHEST = 50_000_000;
export const SKIP_COST = 10;
export const WEEKLY_UNLOCK_LEVEL = 3;
export const PLAYER_LEVEL = 1;
