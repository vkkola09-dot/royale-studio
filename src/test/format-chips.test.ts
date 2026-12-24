import { describe, expect, it } from "vitest";

import { formatChips } from "@/lib/lobby-map";

describe("formatChips", () => {
  it("shows the lobby's starting balance as 4.66L", () => {
    expect(formatChips(466_000)).toBe("4.66L");
  });
  it("uses K, L and Cr units", () => {
    expect(formatChips(50_000)).toBe("50K");
    expect(formatChips(1_000_000)).toBe("10L");
    expect(formatChips(60_000_000)).toBe("6Cr");
    expect(formatChips(950)).toBe("950");
  });
});
