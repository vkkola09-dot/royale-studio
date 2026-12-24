import { readFileSync, readdirSync, writeFileSync, renameSync } from "node:fs";
import { zipSync, unzipSync } from "fflate";
import assert from "node:assert/strict";
const { section } = JSON.parse(readFileSync("package.json", "utf8"));
assert(/^[a-z-]+$/.test(section), "Run inside an individual section kit");
const root = "src/modules/" + section + "/";
const files = {};
function collect(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const name = dir + entry.name;
    if (entry.isDirectory()) collect(name + "/");
    else if (entry.isFile() && /\.(tsx?|css|svg|webp|json)$/.test(name))
      files[name] = readFileSync(name);
  }
}
collect(root);
files["section.json"] = readFileSync("section.json");
assert(files[root + "index.tsx"]);
const data = zipSync(files, { level: 8, mtime: new Date(2024, 0, 1) });
const checked = unzipSync(data);
for (const [name, bytes] of Object.entries(files)) assert(bytes.equals(checked[name]));
const output = section + "-update.zip";
writeFileSync(output + ".tmp", data);
renameSync(output + ".tmp", output);
console.log(output, data.length, "bytes. After review, use npm run apply:section -- path/to/" + output + " in the master.");

