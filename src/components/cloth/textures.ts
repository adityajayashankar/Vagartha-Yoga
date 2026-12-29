/** Lets the browser get on with anything else that is waiting. */
export const rest = (ms = 0) =>
  new Promise<void>((done) => setTimeout(done, ms));

/** Threads for one 512px repeat of handloom cotton: slope in RG, tone in B, sheen in A. */
export async function weaveTile() {
  const size = 1024;
  const threads = 172;
  const image = new ImageData(size, size);
  const data = image.data;
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const yarn = () =>
    Array.from({ length: threads }, () => ({
      tone: random(),
      phase: random() * Math.PI * 2,
      turns: 1 + Math.floor(random() * 5),
      slub: random(),
    }));
  const warp = yarn();
  const weft = yarn();
  // Sines are tabled: a million pixels of them would hold up a phone.
  const thickness = (yarns: typeof warp) =>
    yarns.map((y) =>
      Float32Array.from({ length: size }, (_, at) => {
        const wave =
          0.5 + 0.5 * Math.sin((at / size) * Math.PI * 2 * y.turns + y.phase);
        return y.tone * 0.55 + 0.72 * wave * wave * y.slub;
      }),
    );
  const warpBody = thickness(warp);
  const weftBody = thickness(weft);
  const pitch = size / threads;
  const across = Array.from({ length: size }, (_, at) => ({
    thread: Math.floor(at / pitch),
    sin: Math.sin(((at / pitch) % 1) * Math.PI),
    cos: Math.cos(((at / pitch) % 1) * Math.PI),
  }));
  for (let y = 0; y < size; y++) {
    // Woven in strips, so the page can answer a tap in between.
    if (y % 64 === 0) await rest();
    const { thread: row, sin: sy, cos: cy } = across[y];
    for (let x = 0; x < size; x++) {
      const { thread: column, sin: sx, cos: cx } = across[x];
      const over = (row + column) % 2 === 0;
      const body = over ? warpBody[column][y] : weftBody[row][x];
      const relief = over ? sx * 0.65 + sy * 0.35 : sy * 0.65 + sx * 0.35;
      const slope = 52 * (0.35 + body * 0.9);
      const at = (y * size + x) * 4;
      data[at] = 128 - cx * slope * (over ? 1 : 0.35);
      data[at + 1] = 128 - cy * slope * (over ? 0.35 : 1);
      data[at + 2] = 255 * Math.min(1, 0.2 + 0.42 * relief + 0.4 * body);
      data[at + 3] =
        255 *
        Math.min(
          1,
          (over ? 0.3 : 0.95) * (0.4 + 0.6 * relief) * (0.55 + 0.6 * body),
        );
    }
  }
  return image;
}

/** One repeat of a temple border: gopuram teeth, a buti row, fine lines and a dyed selvedge. */
export function borderTile() {
  const width = 512;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#f00";
  const teeth = 4;
  const toothWidth = width / teeth;
  const steps = 6;
  for (let i = 0; i < teeth; i++)
    for (let step = 0; step < steps; step++) {
      const inset = (step / steps) * toothWidth * 0.46;
      ctx.fillRect(
        i * toothWidth + inset,
        196 - ((step + 1) * 176) / steps,
        toothWidth - inset * 2,
        176 / steps + 1,
      );
    }
  ctx.fillRect(0, 195, width, 160);
  ctx.fillRect(0, 372, width, 12);
  ctx.fillRect(0, 400, width, 12);
  ctx.fillStyle = "#000";
  for (let i = 0; i < 4; i++) {
    const x = (i + 0.5) * toothWidth;
    ctx.beginPath();
    ctx.moveTo(x, 232);
    ctx.lineTo(x + 24, 274);
    ctx.lineTo(x, 316);
    ctx.lineTo(x - 24, 274);
    ctx.fill();
  }
  ctx.fillStyle = "#0f0";
  ctx.fillRect(0, 432, width, 80);
  return canvas;
}

/** Marks above and below the line reach past the text box by this much. */
export const overscan = (element: HTMLElement) =>
  parseFloat(getComputedStyle(element).fontSize) * 0.35;

/** Draws an element's text exactly where the browser would, ready to be woven. */
export function wordTile(element: HTMLElement, scale: number) {
  const style = getComputedStyle(element);
  const margin = overscan(element);
  const width = element.offsetWidth + margin * 2;
  const height = element.offsetHeight + margin * 2;
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.scale(scale, scale);
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "alphabetic";
  const text = element.textContent ?? "";
  const metrics = ctx.measureText(text);
  const ascent = metrics.fontBoundingBoxAscent;
  const descent = metrics.fontBoundingBoxDescent;
  ctx.fillText(text, margin, (height - ascent - descent) / 2 + ascent);
  return canvas;
}
