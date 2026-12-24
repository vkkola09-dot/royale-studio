// No npm install needed for the checkout step.
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const [id, option] = process.argv.slice(2);
const { shared, modules } = JSON.parse(readFileSync("MODULES.json", "utf8"));
assert(Object.hasOwn(modules, id), "Choose one of " + Object.keys(modules).join(", "));
assert(!option || option === "--art", "Optional flag: --art");
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
assert.equal(git("branch", "--show-current"), "review", "Use a fresh review checkout");
const { path, dependencies } = modules[id];
const files = [...shared, ...dependencies, path, ...(option ? ["src/assets/"] : [])];
const sparse = git("rev-parse", "--git-path", "info/sparse-checkout");
if (existsSync(sparse) && git("config", "--bool", "core.sparseCheckout") === "true") {
  assert.equal(
    git("config", "--bool", "core.sparseCheckoutCone"),
    "false",
    "Start with the non-cone checkout in AGENTS.md",
  );
  execFileSync("git", ["sparse-checkout", "add", "--stdin"], {
    input: files.map((f) => "/" + f + "\n").join(""),
    stdio: ["pipe", "inherit", "inherit"],
  });
}
for (const f of files) assert(existsSync(f), "Missing preview input " + f);
console.log(
  "Edit only " +
    path +
    " and read " +
    path +
    "AGENTS.md. Run npm ci once and npm run module -- " +
    id,
);
