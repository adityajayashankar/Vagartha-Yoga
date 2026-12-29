"use client";

import { useEffect, useRef } from "react";

/**
 * Words darken in reading order as the passage crosses the screen.
 * Adapted from ScrollReveal in React Bits by David Haz (MIT + Commons Clause),
 * https://reactbits.dev. Rewritten without GSAP; unread words keep AA contrast.
 */
export default function ScrollText({ children }: { children: string }) {
  const text = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const element = text.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = [...element.querySelectorAll<HTMLElement>("span")];
    let frame = 0;
    const paint = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const start = innerHeight * 0.86;
      const end = innerHeight * 0.42;
      const progress = (start - box.top) / (start - end + box.height * 0.6);
      words.forEach((word, i) => {
        const t = (progress * (words.length + 5) - i) / 5;
        word.style.setProperty(
          "--read",
          `${Math.round(Math.min(1, Math.max(0, t)) * 100)}%`,
        );
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  return (
    <p className="scroll-text" ref={text}>
      {children.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </p>
  );
}
