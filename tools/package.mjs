import { zipSync, unzipSync, strFromU8 } from "fflate";
import {
  existsSync,
  readFileSync,
  writeFileSync,
  renameSync,
  unlinkSync,
  readdirSync,
  statSync,
} from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const read = (p) => readFileSync(p);
function walk(dir) {
  return readdirSync(dir)
    .sort()
    .flatMap((n) => {
      const f = dir + "/" + n;
      return statSync(f).isDirectory() ? walk(f) : [f];
    });
}
function equal(a, b) {
  return (
    Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every((k) => b[k] && Buffer.from(a[k]).equals(b[k]))
  );
}
function replace(path, files, game = false) {
  const old = existsSync(path) ? unzipSync(read(path)) : null;
  if (old && equal(files, old)) {
    console.log("Unchanged", path);
    return;
  }
  if (old) {
    if (game) {
      const before = JSON.parse(strFromU8(old["game.json"])),
        after = JSON.parse(strFromU8(files["game.json"]));
      assert(
        before.id === after.id && after.version > before.version,
        "Update the version before replacing this pack",
      );
    } else
      for (const key of Object.keys(old))
        assert(Object.hasOwn(files, key), "Release would drop " + key);
  }
  const tmp = path + "." + process.pid + ".tmp";
  try {
    writeFileSync(tmp, zipSync(files, { level: 4, mtime: new Date(2024, 0, 1) }), { flag: "wx" });
    assert(equal(files, unzipSync(read(tmp))), "Archive verification failed");
    renameSync(tmp, path);
    console.log("Verified and published", path);
  } finally {
    if (existsSync(tmp)) unlinkSync(tmp);
  }
}
if (process.argv[2] === "game") {
  assert(process.argv[3], "Provide a game folder with npm run pack:game -- path/to/game");
  const dir = resolve(process.argv[3]);
  const files = { "game.json": read(dir + "/game.json"), "index.html": read(dir + "/index.html") };
  const game = JSON.parse(files["game.json"].toString("utf8").replace(/^\uFEFF/, ""));
  assert(
    /^[a-z][a-z0-9-]{1,39}$/.test(game.id) &&
      Number.isSafeInteger(game.version) &&
      game.version > 0 &&
      game.schema === 1,
  );
  assert(files["index.html"].length <= 8388608 && files["game.json"].length <= 4096);
  replace(resolve(dir, "..", game.id + ".zip"), files, true);
} else {
  const source = [
    "AGENTS.md",
    "README.md",
    "THIRD_PARTY.txt",
    "ASSETS.md",
    "index.html",
    "main.tsx",
    "tsconfig.json",
    "vite.config.mjs",
    "vitest.config.ts",
    "package.json",
    "package-lock.json",
    ".prettierrc",
    "tools/package.mjs",
    "tools/modules.mjs",
    "tools/sections.mjs",
    "tools/export.mjs",
    "MODULES.md",
    "MODULES.json",
    "tools/focus.mjs",
    ...walk("src/modules").filter((f) => f.endsWith("/AGENTS.md")),
    "WORKFLOW.md",
    "tools/review.mjs",
    ".gitignore",
    ".gitattributes",
    ...walk("src").filter((x) => /\.(?:ts|tsx|css|png|svg|webp|jpg|jpeg|woff2|json)$/i.test(x)),
  ];
  const full = [...source, "dist/index.html"];
  for (const [name, paths, prefix] of [
    ["RoyaleStudio-Upload.zip", source, ""],
    ["RoyaleStudio.zip", full, "RoyaleStudio/"],
  ]) {
    const files = Object.fromEntries(paths.map((f) => [prefix + f, read(f)]));
    replace(resolve("..", name), files);
  }
}
