export const LANGUAGES = [
  { id: "en", label: "English" },
  { id: "hi", label: "हिंदी" },
  { id: "gu", label: "ગુજરાતી" },
  { id: "ur", label: "اُردُو" },
  { id: "es", label: "Español" },
] as const;
export type LanguageId = (typeof LANGUAGES)[number]["id"];

export const TOGGLES = [
  { id: "sounds", label: "Sounds", hint: "Card flips, chips and wins" },
  { id: "notifications", label: "Notifications", hint: "Rewards and table invites" },
  { id: "vibration", label: "Vibration", hint: "Buzz on your turn" },
  { id: "friendRequests", label: "Get Friend Requests", hint: "Let other players add you" },
  { id: "music", label: "Background Music", hint: "Royal court soundtrack" },
] as const;
export type ToggleId = (typeof TOGGLES)[number]["id"];
