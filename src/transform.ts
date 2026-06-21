/** Uppercase the first character, leaving the rest unchanged. */
export function capitalize(input: string): string {
  return input.length === 0 ? input : input[0]!.toUpperCase() + input.slice(1);
}

/** Lowercase the first character, leaving the rest unchanged. */
export function uncapitalize(input: string): string {
  return input.length === 0 ? input : input[0]!.toLowerCase() + input.slice(1);
}

/**
 * Pad both sides so `input` is centered within `length`. Extra padding goes on
 * the right.
 *
 * ```ts
 * center("hi", 6);        // "  hi  "
 * center("hi", 7, "*");   // "**hi***"
 * ```
 */
export function center(input: string, length: number, pad = " "): string {
  if (input.length >= length || pad.length === 0) return input;
  const total = length - input.length;
  const left = Math.floor(total / 2);
  const right = total - left;
  return repeatTo(pad, left) + input + repeatTo(pad, right);
}

function repeatTo(pad: string, count: number): string {
  if (count <= 0) return "";
  return pad.repeat(Math.ceil(count / pad.length)).slice(0, count);
}

/**
 * Remove the common leading indentation from every line — for clean multi-line
 * template literals. The first line is ignored if it is blank, and leading/
 * trailing blank lines are trimmed.
 *
 * ```ts
 * dedent(`
 *   Hello
 *     World
 * `);
 * // "Hello\n  World"
 * ```
 */
export function dedent(input: string): string {
  const lines = input.replace(/^\n/, "").replace(/\n[ \t]*$/, "").split("\n");
  let min = Infinity;
  for (const line of lines) {
    if (line.trim() === "") continue;
    const indent = line.match(/^[ \t]*/)![0].length;
    if (indent < min) min = indent;
  }
  if (!Number.isFinite(min)) min = 0;
  return lines.map((line) => line.slice(min)).join("\n");
}

/** Ensure `input` starts with `prefix`, adding it only if missing. */
export function ensurePrefix(input: string, prefix: string): string {
  return input.startsWith(prefix) ? input : prefix + input;
}

/** Ensure `input` ends with `suffix`, adding it only if missing. */
export function ensureSuffix(input: string, suffix: string): string {
  return input.endsWith(suffix) ? input : input + suffix;
}

/** Remove `prefix` from the start of `input` if present. */
export function stripPrefix(input: string, prefix: string): string {
  return prefix !== "" && input.startsWith(prefix) ? input.slice(prefix.length) : input;
}

/** Remove `suffix` from the end of `input` if present. */
export function stripSuffix(input: string, suffix: string): string {
  return suffix !== "" && input.endsWith(suffix) ? input.slice(0, -suffix.length) : input;
}
