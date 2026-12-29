// Crops the Unsplash originals and gives them one shared grade: a little less
// colour, warmer light, and shadows that lean towards the plum of the text.
//   node scripts/prepare-photos.mjs <folder with the originals>
// Then makes every size the pages use, and the index they import. To redo only
// the sizes from the graded photos in src/photos, leave the folder out.
// Sources and photographers are listed in docs/artwork.md.
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const from = process.argv[2];
const widths = [400, 640, 900, 1200, 1800, 2600];

const photos = {
  loom: { width: 1200, height: 1700, left: 0, top: 150, w: 1800, h: 2550 },
  regular: { width: 1200, height: 1600, left: 880, top: 0, w: 1600, h: 2133 },
  prenatal: { width: 1200, height: 1600, left: 725, top: 0, w: 1291, h: 1722 },
  postnatal: { width: 1200, height: 1600, left: 0, top: 250, w: 1800, h: 2400 },
  room: { width: 2400, height: 1360, left: 0, top: 200, w: 3000, h: 1700 },
  river: { width: 2600, height: 965, left: 0, top: 0, w: 3000, h: 1114 },
  // Shot against the sun, so it needs more light and warmth than the rest.
  alone: {
    width: 1200,
    height: 1500,
    left: 190,
    top: 33,
    w: 1360,
    h: 1700,
    light: 1.26,
    warm: 1.035,
  },
  lamp: { width: 1100, height: 1375, left: 540, top: 0, w: 1066, h: 1333 },
  jasmine: { width: 1100, height: 1467, left: 0, top: 80, w: 1800, h: 2400 },
};
const lift = [12, 5, 9];
const warmth = [1.015, 1, 0.955];

if (from)
  for (const [
    name,
    { width, height, left, top, w, h, light = 1, warm = 1 },
  ] of Object.entries(photos))
    await sharp(path.join(from, `${name}.jpg`))
      .extract({ left, top, width: w, height: h })
      .resize(width, height)
      .modulate({ saturation: warm > 1 ? 0.62 : 0.86, brightness: light })
      .linear(
        warmth.map(
          (gain, i) => gain * [warm, 1, 1 / warm][i] * (1 - lift[i] / 255),
        ),
        lift,
      )
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(`src/photos/${name}.jpg`);

await rm("src/photos/sizes", { recursive: true, force: true });
await mkdir("src/photos/sizes", { recursive: true });
const imports = [];
const entries = [];
await Promise.all(
  Object.entries(photos).map(async ([name, { width, height }]) => {
    const master = `src/photos/${name}.jpg`;
    const sizes = [...widths.filter((size) => size < width), width];
    for (const size of sizes) {
      const image = sharp(master).resize(size);
      const file = `src/photos/sizes/${name}-${size}`;
      await image.clone().avif({ quality: 56 }).toFile(`${file}.avif`);
      await image.clone().webp({ quality: 76 }).toFile(`${file}.webp`);
    }
    const variable = (size, type) => `${name}${size}${type}`;
    for (const size of sizes)
      for (const type of ["avif", "webp"])
        imports.push(
          `import ${variable(size, type)} from "./sizes/${name}-${size}.${type}";`,
        );
    const list = (type) => sizes.map((size) => variable(size, type)).join(", ");
    entries.push(
      `export const ${name}: Picture = { width: ${width}, height: ${height}, avif: [${list("avif")}], webp: [${list("webp")}] };`,
    );
  }),
);
await writeFile(
  "src/photos/index.ts",
  `// Made by scripts/prepare-photos.mjs. Do not edit by hand.
import type { StaticImageData } from "next/image";
${imports.sort().join("\n")}

export type Picture = { width: number; height: number; avif: StaticImageData[]; webp: StaticImageData[] };

${entries.sort().join("\n")}
`,
);
