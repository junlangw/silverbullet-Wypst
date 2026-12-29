---
name: Library/junlangw/Silverbullet-Wypst
tags: meta/library
files:
  - Silverbullet-Wypst/katex.mjs
  - Silverbullet-Wypst/katex.min.css
  - Silverbullet-Wypst/typst.mjs
  - Silverbullet-Wypst/wypst.js
  - Silverbullet-Wypst/wypst.wasm
  - Silverbullet-Wypst/fonts/KaTeX_Typewriter-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Size4-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Size3-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Size2-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Size1-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Script-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_SansSerif-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_SansSerif-Italic.woff2
  - Silverbullet-Wypst/fonts/KaTeX_SansSerif-Bold.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Math-Italic.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Math-BoldItalic.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Main-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Main-Italic.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Main-Bold.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Main-BoldItalic.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Fraktur-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Fraktur-Bold.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Caligraphic-Regular.woff2
  - Silverbullet-Wypst/fonts/KaTeX_Caligraphic-Bold.woff2
  - Silverbullet-Wypst/fonts/KaTeX_AMS-Regular.woff2
---

# Silverbullet Wypst
Renders `$ ... $` (inline) and `$$ ... $$` (block) math. Typst uses [wypst](https://github.com/0xpapercut/wypst), [kern](https://github.com/tejasprabhune/kern) or [Typlet](https://github.com/dbccccccc/Typlet), LaTeX uses [KaTeX](https://katex.org/).

> **Caution:** With the Typst renderer set to kern or Typlet, this library downloads that renderer's code (and, for Typlet, its stylesheet and fonts) from a public CDN and runs it in Silverbullet: by default from jsDelivr, unpkg and esm.sh. The CDN sees your IP address and which files you load, and the code it serves runs with Silverbullet's access to your space. The versions are pinned, but the files are not checked against a hash. With the default renderer, wypst, nothing is downloaded: it is bundled with the library. To limit it to one CDN, set "CDN" (see [CDN](#cdn)).

A formula with a LaTeX command (a backslash followed by a non-space character, like `\pi`) is LaTeX. Everything else is Typst. This rule follows the Logseq plugin [logseq-wypst](https://github.com/luh-05/logseq-wypst).

To render everything as Typst, turn off "Detect LaTeX" in `Configuration: Open`, or set this in CONFIG:

```lua
config.set("silverbulletWypst.detectLatex", false)
```

To pick the Typst renderer, change "Typst renderer" in `Configuration: Open`, or set this in CONFIG:

```lua
config.set("silverbulletWypst.typstRenderer", "kern")
```

- `wypst` (default) is built on the Typst 0.10 parser, but it is no longer maintained and does not support some syntax, such as primes (`S'`). Write `S^prime` instead, or use kern or Typlet.
- `kern` is a small JavaScript renderer for Typst 0.14 math. It is newer and still before version 1.0. It renders with the browser's MathML support. It is not bundled: the first Typst formula loads it (71 KB) from a CDN, so that needs an internet connection.
- `typlet` is a JavaScript port of Typst 0.15 math layout, set in Typst's default math font. It is newer and still before version 1.0. Like kern, it is not bundled: the first Typst formula loads it (447 KB, plus its stylesheet and fonts as formulas need them) from a CDN.

## CDN
kern and Typlet load from a CDN. By default ("CDN" is `race`), they load from jsDelivr, unpkg and esm.sh at the same time and use the first to answer, so a blocked or slow CDN does not stop them. This downloads the library once from each CDN: about 0.2 MB for kern, 1.3 MB for Typlet.

To load from one CDN only:
1. Run `Configuration: Open`.
2. Under "Silverbullet Wypst", set "CDN" to `jsdelivr`, `unpkg` or `esm.sh`.
3. Reload the page.

To go back to the default, set "CDN" to `race` and reload the page.

The same settings in CONFIG:

```lua
-- one CDN: "jsdelivr", "unpkg" or "esm.sh"
config.set("silverbulletWypst.cdn", "jsdelivr")

-- the default
config.set("silverbulletWypst.cdn", "race")
```

## Examples
Typst: $sum_(n >= 1) 1/n^2 = pi^2/6$

LaTeX: $\sum_{n \geq 1} \frac{1}{n^2} = \frac{\pi^2}{6}$

$$
integral_(-infinity)^infinity e^(-x^2) dif x = sqrt(pi)
$$

## Info
The current $\KaTeX$ version is ${latex.katex.version}. wypst is 0.0.8 (Typst 0.10). kern is 0.2.0 (Typst 0.14). Typlet is 0.2.0 (Typst 0.15).

## Syntax
```space-lua
syntax.define {
  name = "LatexInline",
  startMarker = "\\$(?!\\{)",
  endMarker = "\\$(?!\\{)",
  mode = "inline",
  startMarkerClass = "sb-latex-mark",
  bodyClass = "sb-latex-body",
  endMarkerClass = "sb-latex-mark",
  render = function(body)
    return latex.inline(body)
  end
}

syntax.define {
  name = "LatexBlock",
  startMarker = "^\\$\\$$",
  endMarker = "^\\$\\$$",
  mode = "block",
  startMarkerClass = "sb-latex-mark",
  bodyClass = "sb-latex-body",
  endMarkerClass = "sb-latex-mark",
  render = function(body)
    return latex.block(body)
  end
}
```

## Implementation
```space-lua
-- priority: 100
config.defineCategory {
  name = "Silverbullet Wypst",
  description = "Typst and LaTeX math rendering.",
}

config.define("silverbulletWypst", {
  description = "Silverbullet Wypst math rendering",
  type = "object",
  properties = {
    detectLatex = {
      type = "boolean",
      default = true,
      description = "Render formulas with a LaTeX command (like \\pi) with KaTeX. Turn off to render everything as Typst.",
      ui = { category = "Silverbullet Wypst", label = "Detect LaTeX" },
    },
    typstRenderer = {
      type = "string",
      enum = { "wypst", "kern", "typlet" },
      default = "wypst",
      description = "Library that renders Typst formulas.",
      ui = { category = "Silverbullet Wypst", label = "Typst renderer" },
    },
    cdn = {
      type = "string",
      enum = { "race", "jsdelivr", "unpkg", "esm.sh" },
      default = "race",
      description = "CDN that kern and Typlet load from. \"race\" (default) loads from all three and uses the first to answer. Reload the page after a change.",
      ui = { category = "Silverbullet Wypst", label = "CDN" },
    },
  },
})
```

```space-lua
latex = {
  katex = js.import(string.format("%s.fs/Library/junlangw/Silverbullet-Wypst/katex.mjs", system.getURLPrefix())),
  typst = js.import(string.format("%s.fs/Library/junlangw/Silverbullet-Wypst/typst.mjs", system.getURLPrefix()))
}

-- LaTeX if the expression has a command (a backslash followed by a non-space), otherwise Typst.
-- Setting silverbulletWypst.detectLatex to false renders everything as Typst.
-- silverbulletWypst.typstRenderer picks the Typst renderer: "wypst", "kern" or "typlet".
-- silverbulletWypst.cdn picks where kern and Typlet load from: "race", "jsdelivr", "unpkg" or "esm.sh".
local function renderToString(expression, options)
  if config.get("silverbulletWypst.detectLatex", true) and string.find(expression, "\\%S") then
    return latex.katex.renderToString(expression, options)
  end
  return latex.typst.renderToString(expression, options,
    config.get("silverbulletWypst.typstRenderer", "wypst"),
    config.get("silverbulletWypst.cdn", "race"))
end

function latex.inline(expression)
  local html = renderToString(expression, {
    trust = true,
    throwOnError = false,
    displayMode = false
  })

  return widget.new {
    display = "inline",
    html = html,
    cssClasses = { "sb-wypst-inline" }
  }
end

function latex.block(expression)
  local html = renderToString(expression, {
    trust = true,
    throwOnError = false,
    displayMode = true
  })

  return widget.new {
    display = "block",
    html = html
  }
end
```

```space-style
@import url(".fs/Library/junlangw/Silverbullet-Wypst/katex.min.css");

/* SilverBullet 3 frames inline widgets with a border and an inset box-shadow
   ring. The sb-wypst-inline class marks this library's widgets; the :has
   fallback covers KaTeX widgets from anywhere else in the space. */
.sb-wypst-inline,
.sb-lua-directive-inline:has(.katex-html) {
  border: none !important;
  box-shadow: none !important;
}

/* Raw $$/$ math source is only visible while the cursor is inside it, so
   this gives the editing view a monospace face without touching the
   rendered widget. --editor-monospace-font is SilverBullet's theme
   variable for code faces (see
   https://github.com/silverbulletmd/silverbullet/blob/1a4e3ad61b2ae696cdb33790a7282b5a30a5e63d/client/styles/editor.scss). */
.sb-latex-mark,
.sb-latex-body {
  font-family: var(--editor-monospace-font, monospace);
}
```
