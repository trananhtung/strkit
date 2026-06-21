const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const HTML_UNESCAPES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
  "&apos;": "'",
};

/**
 * Escape the five HTML-significant characters so a string is safe to interpolate
 * into markup.
 *
 * ```ts
 * escapeHtml('<a href="x">Tom & Jerry</a>');
 * // "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&lt;/a&gt;"
 * ```
 */
export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]!);
}

/** Reverse {@link escapeHtml} (also understands `&#x27;` and `&apos;`). */
export function unescapeHtml(input: string): string {
  return input.replace(/&(?:amp|lt|gt|quot|apos|#39|#x27);/g, (entity) => HTML_UNESCAPES[entity]!);
}

/**
 * Escape a string so it can be embedded literally inside a `RegExp`.
 *
 * ```ts
 * new RegExp(escapeRegExp("a.b(c)")); // matches the literal "a.b(c)"
 * ```
 */
export function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
