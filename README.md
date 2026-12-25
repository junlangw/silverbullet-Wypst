# Silverbullet Wypst

Typst and LaTeX math for [Silverbullet](https://silverbullet.md). A fork of [Silverbullet Math](https://github.com/MrMugame/silverbullet-math) that adds Typst.

```
Typst: $sum_(n >= 1) 1/n^2 = pi^2/6$
LaTeX: $\sum_{n \geq 1} \frac{1}{n^2} = \frac{\pi^2}{6}$
```

## Install

1. If Silverbullet Math is installed, remove it in the Library Manager. Both libraries define the `$` syntax.
2. Run the `Library: Install` command and enter:
   ```
   https://github.com/junlangw/silverbullet-Wypst/blob/main/Wypst.md
   ```

## Use

Write `$ ... $` for inline math and `$$ ... $$` for block math, with each `$$` on its own line.

A formula with a LaTeX command (a backslash followed by a non-space character, like `\pi`) is rendered as LaTeX, with [KaTeX](https://katex.org/). Everything else is rendered as Typst, including LaTeX without a command, like `$x^{10}$`. This rule follows the Logseq plugin [logseq-wypst](https://github.com/luh-05/logseq-wypst).

## Typst renderers

| Renderer | Typst version | Download | Source |
|---|---|---|---|
| [wypst](https://github.com/0xpapercut/wypst) (default) | 0.10 | 12.7 MB | bundled |
| [kern](https://github.com/tejasprabhune/kern) | 0.14 | 71 KB | CDN |
| [Typlet](https://github.com/dbccccccc/Typlet) | 0.15 | 447 KB, plus fonts | CDN |

Sizes are uncompressed. By default, the kern or Typlet code is downloaded from three CDNs at once, about three times the size shown.

wypst is no longer maintained and does not support some syntax, such as primes: write `S^prime` instead of `S'`. It is installed in your space, and each device downloads it from your Silverbullet server on the first Typst formula. To use it offline, turn on "Sync documents" in `Configuration: Open`. This syncs all non-page files in your space to each device, not only this library.

kern and Typlet are before version 1.0. They load from a CDN on the first Typst formula and need an internet connection.

[SBTypstMath](https://github.com/jasinco/SBTypstMath) is a similar library that bundles the full Typst compiler. At about 30 MB, its first download may take a while. wypst is smaller, but still a sizable download; kern and Typlet are much smaller.

> [!CAUTION]
> kern and Typlet are downloaded from public CDNs and run with Silverbullet's access to your space. By default, jsDelivr, unpkg and esm.sh are all contacted, and each sees your IP address and which files you load. Set `cdn` to use only one. The versions are pinned, but the files are not checked against a hash. The default renderer, wypst, uses no CDN.

## Settings

Run `Configuration: Open` and look under "Silverbullet Wypst", or put only the lines you need in a `space-lua` block in CONFIG:

```lua
-- "wypst" (default), "kern" or "typlet"
config.set("silverbulletWypst.typstRenderer", "kern")

-- false renders everything as Typst (default: true)
config.set("silverbulletWypst.detectLatex", false)

-- where kern and Typlet load from: "jsdelivr", "unpkg", "esm.sh",
-- or "race" (default), which tries all three and uses the first to answer
config.set("silverbulletWypst.cdn", "jsdelivr")
```

Reload the page after changing the CDN; a renderer that is already loaded is not loaded again.

## Disclaimer

This library was written with the help of Claude, an AI assistant. The maintainer has no prior JavaScript experience, so it may contain bugs or security issues. Use it at your own risk.

## License

MIT. Bundled code keeps its own license: wypst (MIT), KaTeX (MIT), Typst (Apache-2.0). The license files are in `Silverbullet-Wypst/`.
