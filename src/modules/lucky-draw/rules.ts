/* ---------- Lucky cards ---------- */
export const LUCKY_PRIZES: ReadonlyArray<{
  kind: string;
  name: string;
  chips: number;
  example: string;
}> = [
  { kind: "trail-aces", name: "Trail of Aces", chips: 60_000_000, example: "A♣ A♥ A♠" },
  { kind: "trail", name: "Trail", chips: 2_400_000, example: "K♣ K♥ K♠" },
  { kind: "pure-sequence", name: "Pure Sequence", chips: 2_400_000, example: "A♥ K♥ Q♥" },
  { kind: "sequence", name: "Sequence", chips: 150_000, example: "A♣ K♥ Q♦" },
  { kind: "color", name: "Color", chips: 102_000, example: "A♦ K♦ J♦" },
  { kind: "pair", name: "Pair", chips: 30_000, example: "A♣ A♥ K♠" },
  { kind: "high-card", name: "Any Card", chips: 6_600, example: "A♣ K♥ J♠" },
];
