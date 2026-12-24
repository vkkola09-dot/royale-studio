import type { ShopOffer } from "@/lib/rewards";
export const houses = [
  "Dynasty",
  "Celestial",
  "Guardians",
  "Paradise",
  "Imperial",
  "Starlight",
  "Ocean",
  "Garden",
];
const names = [
  "Ruby Throne|Peacock Court|Pearl Lotus|Sun King|Twin Cobras|Eagle Wings|Moon Palace|Lion Gate|Elephant Guard|Firebird|Astral Wheel|Diamond Regent",
  "Sun Chariot|Moon Court|Sky Wheel|Thunder King|Spiral Galaxy|Ocean Spear|Lotus Dawn|Ocean Shell|Peacock Sky|Hero Bow|Star Vessel|Dark Eclipse|Serpent Night|Frozen Peaks|North Star|Twilight|Ruby Canopy|Sky Palace|Swan Light|Golden Stag|Star Scales|Flame Gate|Cloud Riders|Silver Falls|Planet Guard",
  "Lion Guard|Jade Cobras|Elephant King|Eagle Crown|Tiger Gate|War Horse|Twin Dragons|Flame Wings|Golden Antlers|Peacock Guard|Raven Court|Jade Dragon|Winged Watch|Snow Tiger|Lion Pearl|River Serpent|Ivory Boar|Jade Shell|Crane Dance|Winged Lions|Moon Wolves|Mountain Bear|Twin Unicorns|Dragon Fire|Desert Kings",
  "Swan Lotus|Orchid Wings|Rose Queen|Hibiscus Dawn|Pearl Wings|Garden Birds|Lotus Court|Swan Pearl|Crystal Bloom|Pink Butterfly|Pearl Rose|Ivory Wings|Flame Lotus|Amethyst Orchid|Island Lily|Violet Wings|Golden Swans|Wisteria|Rose Lotus|Lily Swans|Ruby Bloom|Moon Feather|Coral Garden|Lotus Flight|Paradise Pearl",
  "Golden King|Gem Empress|Pearl Turban|Ivory Spire|Jade Peacock|Twin Blades|Lion Shield|Imperial Shade|Lotus Vessel|Tiger Court|Victory Ride|Sapphire Hall|Ivory Throne|Twin Sceptres|Sun Throne|Festival Lamps|Golden Herd|Emerald Sky|Palace Arch|White Conch|Royal Garden|Royal Archer|Crown Jewels|Pearl Fans|Hidden Treasure",
  "Comet Arc|Lunar Halo|Observatory|Nebula",
  "Pearl Cove|Dolphin Leap|Voyager|Coral Reef",
  "Bloom|Nectar|Silk Wings|Honeycomb",
];
export const crowns = names.flatMap((list, house) =>
  list.split("|").map((label, cell) => ({
    id: "regalia-" + house + "-" + cell,
    label,
    house,
    cell,
    price:
      house >= 5
        ? [0, 300, 650, 1100][cell]!
        : house === 0 && cell === 0
          ? 0
          : [200, 450, 700, 950, 1500][house]! + 50 * (cell % 5),
  })),
);
export const crownMap = new Map(crowns.map((c) => [c.id, c]));

export const FRAMES = [
  ...crowns,
  ...(["glacier", "evergreen", "hearth", "starlit", "yule", "blizzard"] as const).map((id) => ({
    id,
    label: id.charAt(0).toUpperCase() + id.slice(1),
  })),
  { id: "none", label: "Plain" },
  { id: "gold", label: "Royal Gold" },
  { id: "frost", label: "Pearl" },
  { id: "aurora", label: "Aurora" },
  { id: "ruby", label: "Ruby Court" },
  { id: "amethyst", label: "Night Queen" },
] as const;
export type FrameId = (typeof FRAMES)[number]["id"];

/** Frames that are not listed here come with every account. */
export const FRAME_OFFERS: Readonly<Record<string, ShopOffer>> = {
  ...Object.fromEntries(crowns.filter((c) => c.price).map((c) => [c.id, { price: c.price }])),
  glacier: { price: 150 },
  evergreen: { price: 250 },
  hearth: { price: 400 },
  starlit: { price: 900 },
  yule: { price: 600, trialVideos: 3 },
  blizzard: { price: 1500, level: 5 },
};
