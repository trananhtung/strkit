import { describe, it, expect } from "vitest";
import { escapeHtml, unescapeHtml, escapeRegExp } from "../src/index.js";

describe("escapeHtml / unescapeHtml", () => {
  it("escapes the five significant characters", () => {
    expect(escapeHtml('<a href="x">Tom & Jerry\'s</a>')).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;",
    );
  });

  it("round-trips", () => {
    const s = `<b>"A & B" 'c'</b>`;
    expect(unescapeHtml(escapeHtml(s))).toBe(s);
  });

  it("unescapes common apostrophe entities", () => {
    expect(unescapeHtml("it&#x27;s &apos;ok&apos;")).toBe("it's 'ok'");
  });

  it("leaves plain text untouched", () => {
    expect(escapeHtml("plain text")).toBe("plain text");
  });
});

describe("escapeRegExp", () => {
  it("escapes regex metacharacters", () => {
    expect(escapeRegExp("a.b(c)*")).toBe("a\\.b\\(c\\)\\*");
  });

  it("produces a literal-matching pattern", () => {
    const re = new RegExp(escapeRegExp("1+1=2"));
    expect(re.test("1+1=2")).toBe(true);
    expect(re.test("11=2")).toBe(false);
  });
});
