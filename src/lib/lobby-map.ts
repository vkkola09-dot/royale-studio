import type { CSSProperties } from "react";

import avatarsPointer from "@/assets/avatars.webp";
import lobbyPointer from "@/assets/lounge.webp";

const avatarsAsset = avatarsPointer;
const lobbyAsset = lobbyPointer;

export const LOBBY = { url: lobbyAsset } as const;

export type Rect = readonly [x: number, y: number, w: number, h: number];

/** Background that shows only one rectangle of a larger picture. */
export function cropStyle(
  url: string,
  sheetW: number,
  sheetH: number,
  [x, y, w, h]: Rect,
): CSSProperties {
  return {
    backgroundImage: `url(${url})`,
    backgroundSize: `${(sheetW / w) * 100}% ${(sheetH / h) * 100}%`,
    backgroundPosition: `${(x / (sheetW - w)) * 100}% ${(y / (sheetH - h)) * 100}%`,
  };
}

const AVATAR_NAMES = [
  "Ember",
  "Neon",
  "Mystic",
  "Bjorn",
  "Rowan",
  "Cyra",
  "Dario",
  "Sylva",
  "Max",
  "Leo",
  "Elara",
  "Ria",
  "Volt",
  "Cosmo",
  "Infernus",
] as const;
const AVATAR_COLS = [201, 452, 704, 954, 1206] as const;
const AVATAR_ROWS = [141, 385, 630] as const;
const AVATAR_SIZE = 212;

export const AVATARS = AVATAR_NAMES.map((name, index) => {
  const cx = AVATAR_COLS[index % 5] ?? 0;
  const cy = AVATAR_ROWS[Math.floor(index / 5)] ?? 0;
  const rect: Rect = [cx - AVATAR_SIZE / 2, cy - AVATAR_SIZE / 2, AVATAR_SIZE, AVATAR_SIZE];
  return { index, name, style: cropStyle(avatarsAsset, 1408, 768, rect) };
});

/** Chips in Indian units: 466000 -> "4.66L", 60000000 -> "6Cr". */
export function formatChips(amount: number): string {
  const units: Array<[number, string]> = [
    [1e7, "Cr"],
    [1e5, "L"],
    [1e3, "K"],
  ];
  for (const [size, suffix] of units) {
    if (amount >= size) {
      return `${Number((amount / size).toFixed(2))}${suffix}`;
    }
  }
  return String(amount);
}

export type GameId = "teen-patti" | "rummy" | "poker" | "andar-bahar" | "blackjack" | "mystery";

export const GAMES: ReadonlyArray<{
  id: GameId;
  name: string;
  locked?: string;
  blurb: string;
}> = [
  {
    id: "teen-patti",
    name: "Teen Patti",
    blurb: "Three cards, big bluffs.",
  },
  {
    id: "rummy",
    name: "Rummy",
    blurb: "Build sets and runs before anyone else.",
  },
  { id: "poker", name: "Poker", blurb: "Texas Hold'em with friends." },
  {
    id: "andar-bahar",
    name: "Andar Bahar",
    locked: "Reach Level 3 to unlock Andar Bahar.",
    blurb: "Pick a side and watch the cards fall.",
  },
  {
    id: "blackjack",
    name: "Blackjack",
    locked: "Blackjack is locked. Keep levelling up to open it.",
    blurb: "Beat the dealer to 21.",
  },
  {
    id: "mystery",
    name: "Mystery Game",
    locked: "The Mystery Game is still under wraps.",
    blurb: "A surprise is on its way.",
  },
];
