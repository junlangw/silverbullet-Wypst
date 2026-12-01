// Typst renderers. Each one loads on first use, so the one not picked is never downloaded.
let wypst;
let kern;
let typlet;

// kern and Typlet are not bundled: they load from the CDN picked with silverbulletWypst.cdn.
// The versions are pinned, so every CDN serves the same release.
const CDNS = {
  jsdelivr: "https://cdn.jsdelivr.net/npm/",
  unpkg: "https://unpkg.com/",
  "esm.sh": "https://esm.sh/",
};
const KERN = "kern-typ@0.2.0/dist/kern.js";
const TYPLET = "typlet@0.2.0";

// A CDN's name uses that CDN. "race" (the default) loads from all of them and uses the first to answer.
function cdnList(cdn) {
  return CDNS[cdn] ? [CDNS[cdn]] : Object.values(CDNS);
}

function loadError(name, bases) {
  return new Error(`Could not load ${name} from ${bases.join(", ")}. Is the device online?`);
}

export async function renderToString(expression, options, renderer = "wypst", cdn = "race") {
  if (renderer === "typlet") {
    // Typlet's stylesheet comes from the same CDN and loads the fonts it needs from there.
    const bases = cdnList(cdn);
    typlet ??= Promise.any(bases.map(async (base) => ({ base, module: await import(base + TYPLET + "/dist/index.js") })))
      .then(({ base, module }) => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = base + TYPLET + "/fonts/typlet.css";
        document.head.append(link);
        return module;
      })
      .catch(() => {
        typlet = undefined;
        throw loadError("Typlet", bases);
      });
    return (await typlet).renderToString(expression, options);
  }
  if (renderer === "kern") {
    const bases = cdnList(cdn);
    kern ??= Promise.any(bases.map((base) => import(base + KERN))).catch(() => {
      kern = undefined;
      throw loadError("kern", bases);
    });
    return (await kern).renderToString(expression, options);
  }
  // Load wypst and its wasm once, however many formulas render at the same time
  wypst ??= import("./wypst.js")
    .then(async (module) => {
      await module.initialize(new URL("./wypst.wasm", import.meta.url));
      return module;
    })
    .catch((error) => {
      wypst = undefined;
      throw error;
    });
  return (await wypst).renderToString(expression, options);
}
