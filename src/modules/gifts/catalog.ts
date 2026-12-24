import type { ShopOffer } from "@/lib/rewards";
export const GIFTS = [
  { id: "heart", emoji: "❤️", name: "Warm Heart", motion: "pulse" },
  { id: "snowflake", emoji: "❄️", name: "Snowflake", motion: "spin", price: 60 },
  { id: "cocoa", emoji: "☕", name: "Hot Cocoa", motion: "bob", price: 120 },
  { id: "rose", emoji: "🌹", name: "Winter Rose", motion: "sway", price: 150 },
  { id: "bell", emoji: "🔔", name: "Sleigh Bell", motion: "sway", price: 180 },
  { id: "giftbox", emoji: "🎁", name: "Gift Box", motion: "bob", price: 200 },
  { id: "snowman", emoji: "⛄", name: "Snowman", motion: "bob", price: 300, trialVideos: 4 },
  { id: "trophy", emoji: "🏆", name: "Trophy", motion: "pulse", price: 300 },
  { id: "reindeer", emoji: "🦌", name: "Reindeer", motion: "bob", price: 350 },
  { id: "fireworks", emoji: "🎆", name: "Fireworks", motion: "pulse", price: 400 },
  { id: "diamond", emoji: "💎", name: "Ice Diamond", motion: "spin", price: 500 },
  { id: "crown", emoji: "👑", name: "Frost Crown", motion: "pulse", price: 1200, level: 5 },
  { id: "edition0", name: "Comet", emoji: "", motion: "pulse", price: 0 },
  { id: "edition1", name: "Moonlight", emoji: "", motion: "pulse", price: 150 },
  { id: "edition2", name: "Stargazer", emoji: "", motion: "pulse", price: 300 },
  { id: "edition3", name: "Galaxy", emoji: "", motion: "pulse", price: 500 },
  { id: "edition4", name: "Sea Pearl", emoji: "", motion: "pulse", price: 0 },
  { id: "edition5", name: "Dolphin", emoji: "", motion: "pulse", price: 150 },
  { id: "edition6", name: "Sailboat", emoji: "", motion: "pulse", price: 300 },
  { id: "edition7", name: "Coral", emoji: "", motion: "pulse", price: 500 },
  { id: "edition8", name: "Blossom", emoji: "", motion: "pulse", price: 0 },
  { id: "edition9", name: "Hummingbird", emoji: "", motion: "pulse", price: 150 },
  { id: "edition10", name: "Butterfly", emoji: "", motion: "pulse", price: 300 },
  { id: "edition11", name: "Honeybee", emoji: "", motion: "pulse", price: 500 },
] as const satisfies ReadonlyArray<
  { id: string; emoji: string; name: string; motion: string } & ShopOffer
>;
export type GiftId = (typeof GIFTS)[number]["id"];
export const giftById = (id: GiftId) => GIFTS.find((g) => g.id === id) ?? GIFTS[0];
export const giftOffer = (id: GiftId): ShopOffer => {
  const gift: ShopOffer & { id: GiftId } = giftById(id);
  return {
    ...(gift.price !== undefined && { price: gift.price }),
    ...(gift.level !== undefined && { level: gift.level }),
    ...(gift.trialVideos !== undefined && { trialVideos: gift.trialVideos }),
  };
};
/** Chips a gift costs at the table when the player doesn't own it. */
export const giftChipCost = (id: GiftId) => (giftOffer(id).price ?? 0) * 5;
