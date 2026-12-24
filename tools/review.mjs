import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const run = (...args) => execFileSync("git", args, { stdio: "inherit" });
const clean = () => {
  assert.equal(git("branch", "--show-current"), "review", "Switch to review first");
  assert(!git("status", "--porcelain"), "Commit or set aside local edits first");
};
const [action, approved] = process.argv.slice(2);
clean();
run("fetch", "--prune", "origin");
if (action === "sync") run("merge", "--ff-only", "origin/review");
const head = git("rev-parse", "HEAD");
const base = git("rev-parse", "origin/main");
run("merge-base", "--is-ancestor", base, head);
if (action === "share") {
  run("push", "origin", "HEAD:refs/heads/review");
} else {
  assert.equal(head, git("rev-parse", "origin/review"), "Sync or share review first");
  if (action === "approve") {
    assert.equal(approved, head, "Review the current commit first");
    assert(head !== base, "Already on main");
    for (const task of ["check", "test", "build"]) {
      execFileSync(process.execPath, [process.env.npm_execpath, "run", task], { stdio: "inherit" });
    }
    clean();
    run("fetch", "origin");
    assert(
      head === git("rev-parse", "HEAD") &&
        head === git("rev-parse", "origin/review") &&
        base === git("rev-parse", "origin/main"),
      "Branches changed during checks. Review again.",
    );
    run("push", "origin", head + ":refs/heads/main");
    if (
      git("branch", "--list", "main") &&
      git("rev-parse", "main") === base &&
      !git("worktree", "list", "--porcelain").includes("branch refs/heads/main")
    ) {
      run("update-ref", "refs/heads/main", head, base);
    }
  } else {
    assert(["sync", "review"].includes(action));
    run("log", "--format=%h  %an  %s", base + ".." + head);
    run("diff", "--stat", base, head);
    console.log(head === base ? "No pending changes." : "Review ID: " + head);
  }
}
