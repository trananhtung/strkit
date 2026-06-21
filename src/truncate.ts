export interface TruncateOptions {
  /** Marker appended when truncated. Default `"…"`. */
  ellipsis?: string;
  /** Cut on the last word boundary before the limit instead of mid-word. Default `false`. */
  wordBoundary?: boolean;
}

/**
 * Truncate `input` to at most `length` characters **including** the ellipsis.
 * Returns the string unchanged if it already fits.
 *
 * ```ts
 * truncate("The quick brown fox", 9);                       // "The quic…"
 * truncate("The quick brown fox", 9, { wordBoundary: true }); // "The…"
 * ```
 */
export function truncate(input: string, length: number, options: TruncateOptions = {}): string {
  const ellipsis = options.ellipsis ?? "…";
  if (input.length <= length) return input;
  if (length <= ellipsis.length) return ellipsis.slice(0, length);

  const keep = length - ellipsis.length;
  let head = input.slice(0, keep);
  if (options.wordBoundary) {
    const lastSpace = head.lastIndexOf(" ");
    if (lastSpace > 0) head = head.slice(0, lastSpace);
  }
  return head.replace(/\s+$/, "") + ellipsis;
}

/**
 * Truncate by removing the middle, keeping both ends — handy for file paths and
 * hashes.
 *
 * ```ts
 * truncateMiddle("0x1234567890abcdef", 11); // "0x12…cdef"
 * ```
 */
export function truncateMiddle(input: string, length: number, ellipsis = "…"): string {
  if (input.length <= length) return input;
  if (length <= ellipsis.length) return ellipsis.slice(0, length);

  const keep = length - ellipsis.length;
  const front = Math.ceil(keep / 2);
  const back = Math.floor(keep / 2);
  return input.slice(0, front) + ellipsis + (back === 0 ? "" : input.slice(-back));
}
