import { escapeRegExp } from "./escape.js";

export interface TemplateOptions {
  /** Opening delimiter. Default `"{{"`. */
  open?: string;
  /** Closing delimiter. Default `"}}"`. */
  close?: string;
  /** Replacement for a key not found in `data`. Default: leave the placeholder as-is. */
  fallback?: string;
}

/**
 * Fill `{{placeholders}}` from a data object. Keys are trimmed; unknown keys are
 * left untouched (or replaced by `fallback`). Values are coerced to strings.
 *
 * ```ts
 * template("Hi {{name}}, you have {{count}} messages", { name: "Sam", count: 3 });
 * // "Hi Sam, you have 3 messages"
 *
 * template("[%name%]", { name: "x" }, { open: "[%", close: "%]" }); // "x"
 * ```
 */
export function template(
  input: string,
  data: Record<string, unknown>,
  options: TemplateOptions = {},
): string {
  const open = options.open ?? "{{";
  const close = options.close ?? "}}";
  const pattern = new RegExp(`${escapeRegExp(open)}\\s*([\\s\\S]+?)\\s*${escapeRegExp(close)}`, "g");

  return input.replace(pattern, (match, rawKey: string) => {
    const key = rawKey.trim();
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      const value = data[key];
      return value === null || value === undefined ? "" : String(value);
    }
    return options.fallback ?? match;
  });
}
