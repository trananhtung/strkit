# strkit

[![All Contributors](https://img.shields.io/badge/all_contributors-1-orange.svg?style=flat-square)](#contributors-)

> Tiny, type-safe **string utilities** — `truncate`, `template`, `escapeHtml`/`escapeRegExp`, `dedent`, `center`, and prefix/suffix helpers. **Zero dependencies**.

[![CI](https://github.com/trananhtung/strkit/actions/workflows/ci.yml/badge.svg)](https://github.com/trananhtung/strkit/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@billdaddy/strkit.svg)](https://www.npmjs.com/package/@billdaddy/strkit)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@billdaddy/strkit)](https://bundlephobia.com/package/@billdaddy/strkit)
[![types](https://img.shields.io/npm/types/@billdaddy/strkit.svg)](https://www.npmjs.com/package/@billdaddy/strkit)
[![license](https://img.shields.io/npm/l/@billdaddy/strkit.svg)](./LICENSE)

JS strings got `padStart`, `trimEnd`, and `replaceAll` — but you still hand-roll
`truncate`, `escapeHtml`, `escapeRegExp`, and a tiny `{{template}}` in every
project. `strkit` is those everyday string helpers, done once and tested, fully
typed and **tree-shakeable**.

```ts
import { truncate, template, escapeHtml } from "@billdaddy/strkit";

truncate("The quick brown fox", 12);          // "The quick b…"
template("Hi {{name}}", { name: "Sam" });      // "Hi Sam"
escapeHtml('<a href="x">');                    // "&lt;a href=&quot;x&quot;&gt;"
```

## Why strkit?

- **Smart truncation.** `truncate` counts the ellipsis in the limit and can cut on
  a word boundary; `truncateMiddle` keeps both ends (paths, hashes).
- **Safe escaping.** `escapeHtml`/`unescapeHtml` for markup, `escapeRegExp` for
  building patterns from user input.
- **Tiny templating.** `template` fills `{{placeholders}}` with custom delimiters
  and a fallback.
- **The little fixers.** `capitalize`, `center`, `dedent`, `ensurePrefix/Suffix`,
  `stripPrefix/Suffix`.
- **Tree-shakeable.** `sideEffects: false`, ESM + CJS, zero dependencies.

## Install

```bash
npm install @billdaddy/strkit
# or: pnpm add @billdaddy/strkit  /  yarn add @billdaddy/strkit  /  bun add @billdaddy/strkit
```

## Truncation

```ts
import { truncate, truncateMiddle } from "@billdaddy/strkit";

truncate("The quick brown fox", 9);                        // "The quic…"
truncate("The quick brown fox", 9, { wordBoundary: true }); // "The…"
truncate("abcdefgh", 6, { ellipsis: "..." });              // "abc..."
truncateMiddle("0x1234567890abcdef", 11);                  // "0x123…bcdef"
```

## Escaping & templating

```ts
import { escapeHtml, unescapeHtml, escapeRegExp, template } from "@billdaddy/strkit";

escapeHtml("Tom & Jerry");                 // "Tom &amp; Jerry"
unescapeHtml("it&#39;s");                  // "it's"
new RegExp(escapeRegExp("a.b(c)"));        // matches the literal text

template("{{a}} + {{b}} = {{c}}", { a: 1, b: 2, c: 3 }); // "1 + 2 = 3"
template("[%x%]", { x: "y" }, { open: "[%", close: "%]" }); // "y"
template("{{a}} {{b}}", { a: 1 }, { fallback: "?" });    // "1 ?"
```

Unknown keys are left as-is by default; `null`/`undefined` become empty strings.

## Transforms

```ts
import {
  capitalize, uncapitalize, center, dedent,
  ensurePrefix, ensureSuffix, stripPrefix, stripSuffix,
} from "@billdaddy/strkit";

capitalize("hello");          // "Hello"
center("hi", 6);              // "  hi  "
ensurePrefix("path", "/");    // "/path"
stripSuffix("file.ts", ".ts"); // "file"

dedent(`
  SELECT *
    FROM users
`); // "SELECT *\n  FROM users"
```

## Pairs well with

| Need | Use |
| --- | --- |
| Convert case (camel/snake/kebab) | [`@billdaddy/casekit`](https://www.npmjs.com/package/@billdaddy/casekit) |
| Slugify text for URLs | [`slugkit`](https://www.npmjs.com/package/slugkit) |

## Contributors ✨

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind are welcome — code, docs, bug reports, ideas, reviews! See the [emoji key](https://allcontributors.org/docs/en/emoji-key) for how each contribution is recognized, and open a PR or issue to get involved.

Thanks goes to these wonderful people:

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/trananhtung"><img src="https://avatars.githubusercontent.com/u/30992229?v=4?s=100" width="100px;" alt="Tung Tran"/><br /><sub><b>Tung Tran</b></sub></a><br /><a href="https://github.com/trananhtung/strkit/commits?author=trananhtung" title="Code">💻</a> <a href="#maintenance-trananhtung" title="Maintenance">🚧</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

## License

[MIT](./LICENSE) © Tung Tran
