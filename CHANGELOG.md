# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-22

### Added

- `truncate` (ellipsis counted in length, optional `wordBoundary`) and
  `truncateMiddle` (keeps both ends).
- `escapeHtml` / `unescapeHtml` (five entities + apostrophe variants) and
  `escapeRegExp`.
- `template` — `{{placeholder}}` interpolation with custom delimiters, key
  trimming, and a fallback for unknown keys.
- Transforms: `capitalize`, `uncapitalize`, `center`, `dedent`, `ensurePrefix`,
  `ensureSuffix`, `stripPrefix`, `stripSuffix`.
- ESM + CJS builds, types, and CI across Node 18 / 20 / 22.
