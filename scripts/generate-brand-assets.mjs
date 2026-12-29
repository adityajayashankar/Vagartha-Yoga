// Renders the still versions of the cloth, the social card and the icons.
// Run after changing src/components/cloth, src/app/icon.svg or the palette:
//   node scripts/generate-brand-assets.mjs
import fs from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import ts from "typescript";

await fs.mkdir("public/cloth", { recursive: true });

/* The live renderer, joined into one plain script so a blank page can run it. */
const parts = await Promise.all(
  ["shaders", "textures", "renderer"].map((name) =>
    fs.readFile(`src/components/cloth/${name}.ts`, "utf8"),
  ),
);
const cloth = ts
  .transpileModule(parts.join("\n").replace(/^import .*$/gm, ""), {
    compilerOptions: { target: "ES2022", module: "ESNext" },
  })
  .outputText.replace(/^export /gm, "");
const font = async (file) =>
  `url(data:font/woff2;base64,${(await fs.readFile(`node_modules/${file}`)).toString("base64")})`;
const gotu = "@fontsource/gotu/files/gotu";
const css = `
@font-face{font-family:G;src:${await font(`${gotu}-latin-400-normal.woff2`)}}
@font-face{font-family:D;src:${await font(`${gotu}-devanagari-400-normal.woff2`)};unicode-range:U+0900-097F}
@font-face{font-family:A;font-weight:100 800;src:${await font("@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2")}}
body{margin:0;color:#3a1031}canvas{display:block;position:fixed;inset:0;width:100%;height:100%}
#word{position:absolute;left:64px;top:34px;font:400 268px/1.5 D;white-space:nowrap;color:transparent}
#text{position:absolute;left:70px;right:64px;bottom:122px;display:flex;justify-content:space-between;align-items:end}
#text b{font:400 56px/1.1 G}#text span{font:400 27px/1.35 A;text-align:right}`;

const browser = await chromium.launch({
  args: ["--enable-gpu", "--use-angle=d3d11"],
});

/** Draws one frame of the cloth and returns the page it was drawn on. */
async function frame({
  width,
  height,
  scale = 1,
  shape,
  html = "",
  hems = [],
}) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: scale,
  });
  await page.setContent(`<style>${css}</style>${html}`);
  await page.addScriptTag({ content: cloth });
  await page.evaluate(
    async ({ width, height, scale, shape, hems }) => {
      const word = document.getElementById("word");
      if (word) await document.fonts.load("40px D", word.textContent);
      await document.fonts.ready;
      const canvas = document.createElement("canvas");
      document.body.prepend(canvas);
      const renderer = await createClothRenderer(canvas);
      if (!renderer) throw new Error("This browser has no WebGL2.");
      renderer.resize(width, height, scale);
      const words = [];
      if (word) {
        const box = word.getBoundingClientRect();
        const margin = overscan(word);
        words.push({
          texture: renderer.weaveWord(word, scale),
          rect: [
            box.left - margin,
            height - box.bottom - margin,
            box.width + margin * 2,
            box.height + margin * 2,
          ],
          reveal: 1,
        });
      }
      const draw = () =>
        renderer.draw({
          time: 3,
          breath: 0.5,
          swell: 0,
          shape,
          pointer: [0, 0, 0],
          words,
          hems,
        });
      // Keep the last frame on the canvas while the picture is taken.
      const loop = () => (draw(), requestAnimationFrame(loop));
      loop();
      await new Promise((done) => setTimeout(done, 300));
    },
    { width, height, scale, shape, hems },
  );
  return page;
}

const loose = [1, 0, 0, 0];
await Promise.all([
  ...[
    ["wide", 1600, 1000],
    ["tall", 800, 1600],
  ].map(async ([name, width, height]) => {
    const page = await frame({ width, height, shape: loose });
    await sharp(await page.screenshot())
      .webp({ quality: 72 })
      .toFile(`public/cloth/${name}.webp`);
  }),
  (async () => {
    // One repeat of the woven border, lit on flat cloth, for browsers without WebGL.
    const page = await frame({
      width: 944,
      height: 944,
      scale: 2,
      shape: [0, 0, 0, 0],
      hems: [0],
    });
    const band = 118 * 2;
    await sharp(await page.screenshot())
      .extract({
        left: band * 2,
        top: 944 * 2 - band,
        width: band,
        height: band,
      })
      .webp({ quality: 82 })
      .toFile("public/cloth/border.webp");
  })(),
  (async () => {
    const page = await frame({
      width: 1200,
      height: 630,
      shape: loose,
      hems: [0],
      html: `<div id="word">वागर्थ</div><div id="text"><b>Vagartha Yoga</b><span>One-to-one yoga, taught live online<br>by Girija Jayashankar</span></div>`,
    });
    await fs.writeFile("public/social-card.png", await page.screenshot());
  })(),
]);
await browser.close();

const icon = await fs.readFile("src/app/icon.svg");
// iOS rounds the corners itself, so its copy fills the square.
await sharp(Buffer.from(icon.toString().replace(' rx="12"', "")), {
  density: 300,
})
  .resize(180, 180)
  .png()
  .toFile("public/apple-touch-icon.png");
const png = await sharp(icon, { density: 144 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await fs.writeFile("public/favicon.ico", Buffer.concat([header, png]));
console.log("Generated cloth stills, social card, favicon and touch icon.");
