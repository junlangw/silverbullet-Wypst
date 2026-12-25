# Silverbullet Wypst

> [!NOTE]
> You may also want to look at similar libraries, such as [SBTypstMath](https://github.com/jasinco/SBTypstMath). It bundles the full Typst compiler (about 30 MB), so the first download may take a while. The kern (71 KB) and Typlet (447 KB, plus fonts) renderers in this library are much smaller.

Typst and LaTeX math for [Silverbullet](https://silverbullet.md). A fork of [Silverbullet Math](https://github.com/MrMugame/silverbullet-math) that adds Typst through [wypst](https://github.com/0xpapercut/wypst).

> [!CAUTION]
> With the Typst renderer set to kern or Typlet, this library downloads that renderer's code (and, for Typlet, its stylesheet and fonts) from a public CDN and runs it in Silverbullet: by default from jsDelivr, unpkg and esm.sh. The CDN sees your IP address and which files you load, and the code it serves runs with Silverbullet's access to your space. The versions are pinned, but the files are not checked against a hash. With the default renderer, wypst, nothing is downloaded: it is bundled with the library. To limit it to one CDN, set "CDN" (see [CDN](Wypst.md#cdn)).

## Limitations
- This library was written with the help of Claude, an AI assistant. The maintainer has no prior JavaScript experience, so it may contain bugs or security issues. It is provided as is, without warranty. Use it at your own risk.
- wypst supports Typst 0.10 math only and is no longer maintained.
- LaTeX without a command, like `$x^{10}$`, is treated as Typst.
- `wypst.wasm` is 12.7 MB. Each device syncs it once and loads it on the first Typst formula.

## Usage
1. If Silverbullet Math is installed, remove it in the Library Manager. Both libraries define the `$` syntax.
2. Run the `Library: Install` command and enter this link:
   ```
   https://github.com/junlangw/silverbullet-Wypst/blob/main/Wypst.md
   ```
3. Write `$ ... $` for inline math and `$$ ... $$` for block math, with each `$$` on its own line.

A formula with a LaTeX command (a backslash followed by a non-space character, like `\pi`) is rendered with KaTeX. Everything else is rendered as Typst. This rule follows the Logseq plugin [logseq-wypst](https://github.com/luh-05/logseq-wypst).

To render everything as Typst, turn off "Detect LaTeX" in `Configuration: Open`, or set this in CONFIG:

```lua
config.set("silverbulletWypst.detectLatex", false)
```

Typst can be rendered with wypst (the default), [kern](https://github.com/tejasprabhune/kern), a newer renderer for Typst 0.14 math, or [Typlet](https://github.com/dbccccccc/Typlet), a port of Typst 0.15 math layout. Pick one with "Typst renderer" in `Configuration: Open`, or with `config.set("silverbulletWypst.typstRenderer", "kern")` (or `"typlet"`). kern and Typlet load from a CDN on first use, so they need an internet connection. By default they load from jsDelivr, unpkg and esm.sh at the same time and use the first to answer.

To change the CDN, run `Configuration: Open` and, under "Silverbullet Wypst", set "CDN":
- `race` (default): the first of jsDelivr, unpkg and esm.sh to answer.
- `jsdelivr`, `unpkg` or `esm.sh`: that CDN only.

Then reload the page. Or set it in CONFIG:

```lua
config.set("silverbulletWypst.cdn", "jsdelivr")
```

The [library page](Wypst.md#cdn) has the details.

## License
MIT. Bundled code keeps its own license: wypst (MIT), KaTeX (MIT), Typst (Apache-2.0). The license files are in `Silverbullet-Wypst/`.
