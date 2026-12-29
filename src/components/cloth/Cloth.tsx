"use client";

import { useEffect, useRef } from "react";
import {
  createClothRenderer,
  type ClothRenderer,
  type Shape,
  type Word,
} from "./renderer";
import { overscan } from "./textures";
import { PAUSE_EVENT, breathAt, clothSignal } from "./signal";

const SHAPES: Record<string, Shape> = {
  loose: [1, 0, 0, 0],
  taut: [0, 1, 0, 0],
  round: [0, 0, 1, 0],
  cradle: [0, 0, 0, 1],
  breath: [0.55, 0, 0, 0],
};
const WEAVE_SECONDS = 1.9;
const UNPICK_SECONDS = 0.7;
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const approach = (from: number, to: number, rate: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-rate * dt));

type Woven = {
  element: HTMLElement;
  texture: WebGLTexture | null;
  margin: number;
  /** 0 when unwoven, 1 when the whole word is in the cloth. */
  progress: number;
};

/**
 * One fixed cloth behind the page. Sections marked data-cloth are windows onto
 * it and name the shape it takes; text marked data-woven becomes gold thread.
 */
export default function Cloth() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current!;
    const root = document.documentElement;
    const sections = [
      ...document.querySelectorAll<HTMLElement>("[data-cloth]"),
    ];
    if (!sections.length) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = matchMedia("(pointer: coarse)");

    let renderer: ClothRenderer | null = null;
    let canvas: HTMLCanvasElement;
    let words: Woven[] = [];
    let frame = 0;
    let disposed = false;
    let quality = 1;
    let width = 0;
    let height = 0;
    let last = 0;
    let clock = 3;
    let activeUntil = 0;
    let slow = 0;
    let measured = 0;
    let shape: Shape = [1, 0, 0, 0];
    let swell = 0;
    let breath = 0.5;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, press: 0, until: 0 };

    const scale = () =>
      Math.min(devicePixelRatio || 1, coarse.matches ? 1.75 : 1.5) * quality;
    const animating = () => !still.matches && !clothSignal.paused;

    function measure() {
      if (!renderer) return;
      width = container.clientWidth;
      height = container.clientHeight;
      renderer.resize(width, height, scale());
      for (const word of words) {
        if (word.texture) renderer.release(word.texture);
        word.texture = null;
      }
    }

    function render(now: number) {
      frame = 0;
      if (disposed || !renderer || document.hidden) return;
      const moving = animating();
      const busy = now < activeUntil || clothSignal.guidedBreath !== null;
      // Ambient drift is slow enough for half the display rate.
      if (moving && !busy && last && now - last < 30) return queue();
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016);
      last = now;

      const target: Shape = [0, 0, 0, 0];
      let total = 0;
      let targetSwell = 0;
      const hems: number[] = [];
      for (const section of sections) {
        const box = section.getBoundingClientRect();
        const seen =
          (Math.min(height, box.bottom) - Math.max(0, box.top)) / height;
        const hem = height - box.bottom;
        if (box.top < height && hem < height + 40) hems.push(hem);
        if (seen <= 0) continue;
        const weight = smooth(0.12, 0.88, seen) + 0.001;
        const kind = section.dataset.cloth!;
        const next = SHAPES[kind] ?? SHAPES.loose;
        total += weight;
        next.forEach((value, i) => (target[i] += value * weight));
        if (kind === "breath") targetSwell += weight;
      }
      root.dataset.clothSeen = String(total > 0);
      if (!total) return void (last = 0);
      const jump = !moving || !measured;
      shape = shape.map((value, i) =>
        jump ? target[i] / total : approach(value, target[i] / total, 5, dt),
      ) as Shape;
      const guided = clothSignal.guidedBreath;
      const swellTo = guided === null ? 0 : targetSwell / total;
      swell = jump ? swellTo : approach(swell, swellTo, 2.4, dt);
      if (moving) {
        clock += dt;
        breath = approach(breath, guided ?? breathAt(clock), 9, dt);
        const pressing = now < pointer.until ? 1 : 0;
        pointer.x = approach(pointer.x, pointer.tx, 7, dt);
        pointer.y = approach(pointer.y, pointer.ty, 7, dt);
        pointer.press = approach(
          pointer.press,
          pressing,
          pressing ? 5 : 1.6,
          dt,
        );
      }

      let prepared = false;
      const woven: (Word & { seen: number })[] = [];
      for (const word of words) {
        const box = word.element.getBoundingClientRect();
        const near = box.bottom > -height && box.top < height * 2;
        // Prepared as it comes near, one word a frame, so none is noticed.
        if (near && !word.texture && (!prepared || still.matches)) {
          prepared = true;
          word.margin = overscan(word.element);
          word.texture = renderer.weaveWord(word.element, Math.min(2, scale()));
        }
        if (box.bottom < -40 || box.top > height + 40 || !word.texture)
          continue;
        const seen =
          (Math.min(height, box.bottom) - Math.max(0, box.top)) / box.height;
        const wanted =
          word.element.dataset.withdrawn === undefined &&
          (!moving || word.progress > 0 || seen > 0.55);
        word.progress = Math.min(
          1,
          Math.max(
            0,
            word.progress +
              (wanted ? dt / WEAVE_SECONDS : -dt / UNPICK_SECONDS),
          ),
        );
        woven.push({
          texture: word.texture,
          rect: [
            box.left - word.margin,
            height - box.bottom - word.margin,
            box.width + word.margin * 2,
            box.height + word.margin * 2,
          ],
          reveal: moving ? smooth(0, 1, word.progress) : wanted ? 1 : 0,
          seen,
        });
      }
      woven.sort((a, b) => b.seen - a.seen);
      const complete = renderer.draw({
        time: clock,
        breath,
        swell,
        shape,
        pointer: [pointer.x, pointer.y, pointer.press],
        words: woven.slice(0, 2),
        // The two nearest the bottom of the screen; any others are off it.
        hems: hems.filter((hem) => hem > -140).slice(0, 2),
      });
      if (!measured) root.dataset.clothLive = "true";
      measured++;

      // Step the resolution down on devices that cannot keep up.
      if (moving && busy && measured > 20 && quality > 0.55) {
        slow = dt > 0.028 ? slow + 1 : Math.max(0, slow - 0.5);
        if (slow > 24) {
          quality *= 0.8;
          slow = 0;
          measure();
        }
      }
      if (moving || prepared || !complete) queue();
    }
    const queue = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(render);
    };
    const wake = () => {
      activeUntil = performance.now() + 500;
      queue();
    };
    const press = (event: PointerEvent) => {
      if (!animating()) return;
      const unit = Math.min(width, height);
      pointer.tx = (event.clientX * 2 - width) / unit;
      pointer.ty = (height - event.clientY * 2) / unit;
      if (pointer.press < 0.02) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.until = performance.now() + 700;
      wake();
    };
    let resizeTimer = 0;
    const observer = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      // Phone browser bars resize the viewport while scrolling; settle first.
      resizeTimer = window.setTimeout(() => {
        measure();
        wake();
      }, 120);
    });

    async function begin() {
      canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      const made = await createClothRenderer(canvas);
      if (disposed) return void made?.dispose();
      if (!made) return;
      renderer = made;
      container.append(canvas);
      canvas.addEventListener("webglcontextlost", (event) => {
        event.preventDefault();
        renderer = null;
        delete root.dataset.clothLive;
      });
      words = [...document.querySelectorAll<HTMLElement>("[data-woven]")].map(
        (element) => ({ element, texture: null, margin: 0, progress: 0 }),
      );
      measure();
      observer.observe(container);
      queue();
    }

    const sample = document.querySelector<HTMLElement>("[data-woven]");
    const face = sample ? getComputedStyle(sample) : null;
    const fonts = face
      ? document.fonts.load(
          `${face.fontWeight} 40px ${face.fontFamily}`,
          sample!.textContent ?? "",
        )
      : Promise.resolve([]);
    fonts
      .catch(() => [])
      .then(() => {
        if (!disposed) begin();
      });

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", press, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener(PAUSE_EVENT, wake);
    document.addEventListener("visibilitychange", wake);
    still.addEventListener("change", wake);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", press);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener(PAUSE_EVENT, wake);
      document.removeEventListener("visibilitychange", wake);
      still.removeEventListener("change", wake);
      delete root.dataset.clothLive;
      delete root.dataset.clothSeen;
      renderer?.dispose();
      canvas?.remove();
    };
  }, []);

  return <div className="cloth" ref={host} aria-hidden="true" />;
}
