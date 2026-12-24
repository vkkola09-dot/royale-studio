import { expect, it } from "vitest";
import { zipSync, strToU8 } from "fflate";
import { checkVersion, parseZip } from "./packages";
const build = (id = "sky-drift", version = 1, extras = {}) =>
  zipSync({
    "game.json": strToU8(
      JSON.stringify({ schema: 1, name: "Sky Drift", id, version, icon: 3, blurb: "Example" }),
    ),
    "index.html": strToU8("<body>Sky</body>"),
    ...extras,
  });
it("accepts a complete offline pack", () => expect(parseZip(build()).html).toContain("Sky"));
it("protects starter IDs and paths", () => {
  expect(() => parseZip(build("poker"))).toThrow();
  expect(() => parseZip(build("sky-drift", 1, { "../other": strToU8("bad") }))).toThrow();
  expect(() => parseZip(build("sky-drift", -1))).toThrow();
  expect(() => parseZip(new Uint8Array(8))).toThrow();
});
it("requires a newer version", () => {
  const a = parseZip(build()),
    b = parseZip(build("sky-drift", 2));
  expect(() => checkVersion(a, a)).toThrow();
  expect(() => checkVersion(a, b)).toThrow();
  expect(() => checkVersion(b, a)).not.toThrow();
});
