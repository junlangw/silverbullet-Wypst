// Typst renderers. Each one loads on first use, so the one not picked is never downloaded.
let wypst;
let kern;

// kern is not bundled: it loads from whichever CDN answers first.
// The version is pinned, so every CDN serves the same release.
const KERN_URLS = [
  "https://cdn.jsdelivr.net/npm/kern-typ@0.2.0/dist/kern.js",
  "https://unpkg.com/kern-typ@0.2.0/dist/kern.js",
  "https://esm.sh/kern-typ@0.2.0/dist/kern.js",
];

export async function renderToString(expression, options, renderer = "wypst") {
  if (renderer === "kern") {
    kern ??= Promise.any(KERN_URLS.map((url) => import(url))).catch(() => {
      kern = undefined;
      throw new Error("Could not load kern from a CDN. Is the device online?");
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
