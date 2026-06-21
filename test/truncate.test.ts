import { describe, it, expect } from "vitest";
import { truncate, truncateMiddle } from "../src/index.js";

describe("truncate", () => {
  it("leaves short strings unchanged", () => {
    expect(truncate("hi", 10)).toBe("hi");
    expect(truncate("exactly10!", 10)).toBe("exactly10!");
  });

  it("truncates with an ellipsis counted in the length", () => {
    expect(truncate("The quick brown fox", 9)).toBe("The quic…");
    expect(truncate("The quick brown fox", 9).length).toBe(9);
  });

  it("respects a custom ellipsis", () => {
    expect(truncate("abcdefgh", 6, { ellipsis: "..." })).toBe("abc...");
  });

  it("cuts on a word boundary when asked", () => {
    expect(truncate("The quick brown fox", 9, { wordBoundary: true })).toBe("The…");
  });

  it("handles tiny lengths gracefully", () => {
    expect(truncate("hello", 1)).toBe("…");
    expect(truncate("hello", 0)).toBe("");
  });
});

describe("truncateMiddle", () => {
  it("keeps both ends", () => {
    expect(truncateMiddle("0x1234567890abcdef", 11)).toBe("0x123…bcdef");
    expect(truncateMiddle("0x1234567890abcdef", 11).length).toBe(11);
  });

  it("leaves short strings alone", () => {
    expect(truncateMiddle("short", 10)).toBe("short");
  });
});
