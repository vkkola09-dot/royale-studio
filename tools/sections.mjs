import { zipSync, unzipSync, strFromU8 } from "fflate";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  renameSync,
  lstatSync,
} from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const focus = {
  friends:
    "Friend list, search, requests, accepting, declining, inviting and finding players. Keep loadFriends and FriendsData compatible with Lucky Draw and Rankings. useRealmData supplies data, update, isPending, isError and refetch. Verify all three tabs and empty search.",
  settings:
    "Language, theme entry, sound preferences, account actions and confirmations. Preserve preference keys and player reset logic. The theme picker is shared. Verify back navigation and cancel destructive actions.",
  store:
    "Shop offers, coins, diamonds, packages, pricing, bonus calculations and order confirmation. Market takes close and an injected FramePanel. Keep Frames separate. Test that a demo purchase credits exactly once.",
  frames:
    "Frame catalogue, pricing, preview, unlock, equip and shared PlayerFace. Frames accepts say(message). Preserve existing IDs, sprite coordinates and PlayerFace props used by Profile, Friends and Rooms. Check owned, locked and insufficient balances.",
  gifts:
    "Gift catalogue, recipient preview, travel and impact effects. Preserve gift indices, shared Magic and Cast contract for rooms. Test gift and throw separately.",
  library:
    "Core visibility and offline game ZIP installation, upgrades and removal. Preserve version guards, size limits, sandbox, tests and browser storage schema.",
  lobby:
    "Main lounge, animated carousel, pointer interaction, navigation and motion controls. Use the shared outlets interface. Test touch and keyboard navigation.",
  themes:
    "Theme selection, tokens, host and sprite presentation. Preserve stable theme IDs, existing artwork indices and shareText fallback.",
  profile:
    "Profile, avatar and frame selectors and statistics. Keep stored IDs and the shared frame API intact.",
  rooms:
    "Room selection, seat preview, chat, gift actions and table information. Preserve the gameViews extension point. No game engine.",
  welcome: "Welcome screen, theme picker, guest entry, email links and terms dialogs.",
  login: "Email sign-in and reset previews. Never collect credentials or add a service.",
  signup: "Account creation preview and existing validation. Keep it local.",
  "daily-bonus":
    "Daily claims, streaks, season chests and countdowns. Maintain record keys and prevent duplicate rewards.",
  challenges:
    "Task progress, skips, rewards and navigation to rooms or free rewards. Check insufficient diamonds.",
  rankings: "Leaderboards, qualification, podium and friend metrics. Keep tabs and reset timers.",
  "free-rewards": "Local video reward demonstration, countdown, limits and bonuses. No ad SDK.",
  invite:
    "Invitation code, copy and share actions, tiers and history. Keep browser sharing user initiated.",
  "lucky-draw": "Lucky card reveal, sending and prize table. Prevent duplicate rewards.",
};
const dir = "src/modules/";
const hash = (b) => createHash("sha256").update(b).digest("hex");
function collect(id) {
  const entries = {};
  function walk(p) {
    assert(lstatSync(p).isDirectory(), "Expected a module directory");
    for (const f of readdirSync(p, { withFileTypes: true })) {
      const file = p + f.name;
      if (f.isDirectory()) walk(file + "/");
      else if (f.isFile() && /\.(tsx?|css|json|svg|webp)$/.test(file))
        entries[file] = readFileSync(file);
    }
  }
  walk(dir + id + "/");
  return entries;
}
const output = resolve("../RoyaleStudio-Sections");
function bundle(id) {
  assert(Object.hasOwn(focus, id), "Unknown section");
  const entries = collect(id);
  const base = Object.fromEntries(Object.entries(entries).map(([k, v]) => [k, hash(v)]));
  entries["section.json"] = Buffer.from(JSON.stringify({ id, base }, null, 2));
  entries["AGENTS.md"] = Buffer.from(`# Royale Studio / ${id}
Work only inside src/modules/${id}/. This is one editable slice of a larger React and TypeScript app, not an installable project. Do not scaffold missing files, install packages or rewrite shared services. Imports starting with @/ resolve under src/. Tailwind v4, Lucide, React Query and TanStack Router are already provided.

${focus[id]}

Preserve named exports, types, integration callbacks and existing feature behavior unless explicitly requested. Keep new CSS local and scoped. Shared styling and artwork live in the master. Use existing hooks and no platform plugins, branding, credentials, tracking, external services or gameplay.

Return only the changed source files at their original paths plus the original section.json unchanged, as a ZIP. No wrapper directory. List tests for the master and flag changes needed outside the module separately. Use npm run kit -- ${id} in the master for an optional runnable preview.
`);
  const zip = zipSync(entries, { level: 8, mtime: new Date(2024, 0, 1) });
  const check = unzipSync(zip);
  for (const [key, data] of Object.entries(entries)) assert(data.equals(check[key]));
  mkdirSync(output, { recursive: true });
  const target = resolve(output, id + ".zip");
  if (!existsSync(target) || !readFileSync(target).equals(zip)) {
    writeFileSync(target + ".tmp", zip);
    renameSync(target + ".tmp", target);
  }
  console.log(id, zip.length);
}
function apply(file) {
  assert(file, "Supply a reviewed section ZIP");
  const data = readFileSync(file);
  assert(data.length <= 4000000, "Unexpected archive size");
  let total = 0;
  const seen = new Set();
  const files = unzipSync(data, {
    filter(entry) {
      total += entry.originalSize;
      assert(total <= 8000000 && !seen.has(entry.name), "Large or duplicate entry");
      seen.add(entry.name);
      return !entry.name.endsWith("/");
    },
  });
  const { id, base } = JSON.parse(strFromU8(files["section.json"]));
  assert(Object.hasOwn(focus, id), "Unknown section");
  const current = collect(id);
  const changes = [];
  for (const [name, bytes] of Object.entries(files)) {
    if (name === "AGENTS.md" || name === "section.json") continue;
    assert(
      name.startsWith(dir + id + "/") && Object.hasOwn(current, name),
      "Unsupported path " + name,
    );
    if (current[name].equals(bytes)) continue;
    assert(hash(current[name]) === base[name], "Local changes detected in " + name);
    changes.push(name);
  }
  if (!changes.length) return console.log("No changes");
  const backup = resolve("../" + id + "-before-" + Date.now() + ".zip");
  writeFileSync(backup, zipSync(current), { flag: "wx" });
  try {
    for (const n of changes) writeFileSync(n, files[n]);
  } catch (error) {
    for (const n of changes) writeFileSync(n, current[n]);
    throw error;
  }
  console.log("Updated", changes, "Backup", backup);
}
const args = process.argv.slice(2);
if (args[0] === "--apply") apply(args[1]);
else for (const id of args.length ? args : readdirSync(dir)) bundle(id);
