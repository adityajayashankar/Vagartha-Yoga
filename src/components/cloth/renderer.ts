import { CRADLE, LOOSE, ROUND, SHADE, TAUT, TOUCH, VERTEX } from "./shaders";
import { borderTile, rest, weaveTile, wordTile } from "./textures";

export type Shape = [
  loose: number,
  taut: number,
  round: number,
  cradle: number,
];

export type Word = {
  texture: WebGLTexture;
  /** Viewport box in CSS pixels: left, bottom, width, height. */
  rect: [number, number, number, number];
  reveal: number;
};

export type Frame = {
  time: number;
  breath: number;
  swell: number;
  shape: Shape;
  pointer: [x: number, y: number, press: number];
  words: Word[];
  /** Bottom edges of the visible cloths, in CSS pixels from the viewport bottom. */
  hems: number[];
};

const RELIEF_SCALE = 0.5;

/** Border height in CSS pixels for a given viewport height. */
export const bandHeight = (height: number) =>
  Math.round(Math.min(118, Math.max(72, height * 0.135)));

/** Resolves once the resting cloth can be drawn, or to null if this browser cannot. */
export async function createClothRenderer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!context) return null;
  const gl = context;
  if (
    !gl.getExtension("EXT_color_buffer_float") &&
    !gl.getExtension("EXT_color_buffer_half_float")
  )
    return null;

  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  /** Starts compiling at once. Asking for the result early would block the page. */
  function program(fragment: string) {
    const result = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(result, shader);
    }
    gl.bindAttribLocation(result, 0, "a");
    gl.linkProgram(result);
    const cache = new Map<string, WebGLUniformLocation | null>();
    let state: "compiling" | "ready" | "failed" = "compiling";
    return {
      use: () => gl.useProgram(result),
      at(name: string) {
        if (!cache.has(name))
          cache.set(name, gl.getUniformLocation(result, name));
        return cache.get(name)!;
      },
      state() {
        if (
          state === "compiling" &&
          (!parallel ||
            gl.isContextLost() ||
            gl.getProgramParameter(result, parallel.COMPLETION_STATUS_KHR))
        )
          state = gl.getProgramParameter(result, gl.LINK_STATUS)
            ? "ready"
            : "failed";
        return state;
      },
    };
  }
  const shade = program(SHADE);
  const loose = program(LOOSE);
  const touch = program(TOUCH);
  for (const needed of [shade, loose, touch]) {
    while (needed.state() === "compiling") await rest(40);
    if (needed.state() === "failed") return null;
  }
  // The other shapes follow while the first is on screen.
  const shapes = [loose, program(TAUT), program(ROUND), program(CRADLE)];

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  function texture(
    unit: number,
    source: TexImageSource,
    wrap: number,
    singleChannel = false,
  ) {
    const result = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, result);
    if (singleChannel)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, source);
    else
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        source,
      );
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return result;
  }
  const weave = texture(1, await weaveTile(), gl.REPEAT);
  gl.bindTexture(gl.TEXTURE_2D, weave);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  await rest();
  texture(2, borderTile(), gl.REPEAT);

  const reliefTexture = gl.createTexture();
  const target = gl.createFramebuffer();
  let cssWidth = 1;
  let cssHeight = 1;
  let reliefWidth = 1;
  let reliefHeight = 1;

  function resize(width: number, height: number, scale: number) {
    cssWidth = width;
    cssHeight = height;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    reliefWidth = Math.max(1, Math.round(canvas.width * RELIEF_SCALE));
    reliefHeight = Math.max(1, Math.round(canvas.height * RELIEF_SCALE));
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, reliefTexture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA16F,
      reliefWidth,
      reliefHeight,
      0,
      gl.RGBA,
      gl.HALF_FLOAT,
      null,
    );
    for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      reliefTexture,
      0,
    );
  }

  /** Returns false while a shape it needed is still compiling. */
  function draw(frame: Frame) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, reliefWidth, reliefHeight);
    // The relief texture must not be bound for reading while it is written.
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const { breath, swell } = frame;
    const depth = (0.86 + 0.26 * breath) * (1 + swell * (0.05 - 0.5 * breath));
    const weights = [...frame.shape];
    let complete = true;
    // Until a shape has compiled, the cloth simply rests in its place.
    for (let i = 1; i < weights.length; i++)
      if (weights[i] > 0.002 && shapes[i].state() !== "ready") {
        weights[0] += weights[i];
        weights[i] = 0;
        if (shapes[i].state() === "compiling") complete = false;
      }
    const lay = (program: (typeof shapes)[number], weight: number) => {
      program.use();
      gl.uniform2f(program.at("uRes"), cssWidth, cssHeight);
      gl.uniform1f(program.at("uTime"), frame.time);
      gl.uniform1f(program.at("uBreath"), breath);
      gl.uniform1f(program.at("uSwell"), swell * breath * 1.05);
      gl.uniform3fv(program.at("uPointer"), frame.pointer);
      gl.uniform1f(program.at("uWeight"), weight);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    weights.forEach((weight, i) => {
      if (weight > 0.002) lay(shapes[i], weight * depth);
    });
    if (swell > 0.001 || frame.pointer[2] > 0.001) lay(touch, 1);
    gl.disable(gl.BLEND);

    shade.use();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.bindTexture(gl.TEXTURE_2D, reliefTexture);
    gl.uniform1i(shade.at("uHeight"), 0);
    gl.uniform1i(shade.at("uWeave"), 1);
    gl.uniform1i(shade.at("uBorder"), 2);
    gl.uniform1i(shade.at("uWordA"), 3);
    gl.uniform1i(shade.at("uWordB"), 4);
    gl.uniform2f(shade.at("uRes"), cssWidth, cssHeight);
    const band = bandHeight(cssHeight);
    gl.uniform1f(shade.at("uBand"), band);
    gl.uniform2f(
      shade.at("uHems"),
      frame.hems[0] ?? -9999,
      frame.hems[1] ?? -9999,
    );
    const [a, b] = frame.words;
    [a, b].forEach((word, index) => {
      gl.activeTexture(gl.TEXTURE3 + index);
      gl.bindTexture(gl.TEXTURE_2D, word?.texture ?? null);
      gl.uniform4fv(
        shade.at(index ? "uRectB" : "uRectA"),
        word?.rect ?? [0, 0, 0, 0],
      );
    });
    gl.uniform2f(shade.at("uReveal"), a?.reveal ?? 0, b?.reveal ?? 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return complete;
  }

  return {
    resize,
    draw,
    weaveWord: (element: HTMLElement, scale: number) =>
      texture(5, wordTile(element, scale), gl.CLAMP_TO_EDGE, true),
    release: (word: WebGLTexture) => gl.deleteTexture(word),
    dispose: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}
export type ClothRenderer = NonNullable<
  Awaited<ReturnType<typeof createClothRenderer>>
>;
