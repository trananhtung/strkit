import { describe, it, expect } from "vitest";
import {
  capitalize,
  uncapitalize,
  center,
  dedent,
  ensurePrefix,
  ensureSuffix,
  stripPrefix,
  stripSuffix,
  template,
} from "../src/index.js";

describe("capitalize / uncapitalize", () => {
  it("changes only the first character", () => {
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("hELLO")).toBe("HELLO");
    expect(uncapitalize("Hello")).toBe("hello");
    expect(capitalize("")).toBe("");
  });
});

describe("center", () => {
  it("centers within a width", () => {
    expect(center("hi", 6)).toBe("  hi  ");
    expect(center("hi", 7)).toBe("  hi   "); // extra goes right
    expect(center("hi", 7, "*")).toBe("**hi***");
  });

  it("returns the string when it already fits", () => {
    expect(center("hello", 4)).toBe("hello");
  });
});

describe("dedent", () => {
  it("strips the common indentation", () => {
    expect(dedent("\n    Hello\n      World\n")).toBe("Hello\n  World");
  });

  it("ignores blank lines when computing indentation", () => {
    expect(dedent("\n  a\n\n  b\n")).toBe("a\n\nb");
  });
});

describe("prefix / suffix helpers", () => {
  it("ensurePrefix / ensureSuffix add only when missing", () => {
    expect(ensurePrefix("path", "/")).toBe("/path");
    expect(ensurePrefix("/path", "/")).toBe("/path");
    expect(ensureSuffix("file", ".ts")).toBe("file.ts");
    expect(ensureSuffix("file.ts", ".ts")).toBe("file.ts");
  });

  it("stripPrefix / stripSuffix remove only when present", () => {
    expect(stripPrefix("/path", "/")).toBe("path");
    expect(stripPrefix("path", "/")).toBe("path");
    expect(stripSuffix("file.ts", ".ts")).toBe("file");
    expect(stripSuffix("file", ".ts")).toBe("file");
  });
});

describe("template", () => {
  it("interpolates placeholders", () => {
    expect(template("Hi {{name}}, {{count}} msgs", { name: "Sam", count: 3 })).toBe(
      "Hi Sam, 3 msgs",
    );
  });

  it("trims keys and coerces values; null/undefined become empty", () => {
    expect(template("{{ a }}-{{b}}", { a: 1, b: null })).toBe("1-");
  });

  it("leaves unknown keys untouched by default", () => {
    expect(template("{{x}} {{y}}", { x: "X" })).toBe("X {{y}}");
  });

  it("supports a fallback and custom delimiters", () => {
    expect(template("{{x}} {{y}}", { x: "X" }, { fallback: "?" })).toBe("X ?");
    expect(template("[%name%]", { name: "z" }, { open: "[%", close: "%]" })).toBe("z");
  });
});
