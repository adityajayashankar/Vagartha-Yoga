"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookLink, Brand } from "./Elements";
import { navigation } from "./content";

/** Sections of the home page use plain anchors, which scroll back even when the hash is unchanged. */
function NavLinks({ onChoose }: { onChoose?: () => void }) {
  const path = usePathname();
  return navigation.map(({ label, href }) =>
    href.includes("#") ? (
      <a key={href} href={href} onClick={onChoose}>
        {label}
      </a>
    ) : (
      <Link
        key={href}
        href={href}
        onClick={onChoose}
        aria-current={
          path === href
            ? "page"
            : path.startsWith(`${href}/`)
              ? "true"
              : undefined
        }
      >
        {label}
      </Link>
    ),
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settled, setSettled] = useState(false);
  const [booking, setBooking] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.querySelector("main section");
    const book = document.querySelector("#book");
    const footer = document.querySelector("footer");
    const inView = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) inView.add(entry.target);
          else inView.delete(entry.target);
        setSettled(!!hero && !inView.has(hero));
        setBooking(
          (!!book && inView.has(book)) || (!!footer && inView.has(footer)),
        );
      },
      { rootMargin: "-80px 0px 0px" },
    );
    for (const element of [hero, book, footer])
      if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("menu-open");
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", dismiss);
    window.addEventListener("pointerdown", outside);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <>
      <header
        className="site-header"
        data-solid={scrolled || open || undefined}
        ref={header}
      >
        <Brand />
        <nav className="desktop-nav" aria-label="Main">
          <NavLinks />
        </nav>
        <BookLink className="header-book" />
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        {open && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Menu">
            <NavLinks onChoose={() => setOpen(false)} />
          </nav>
        )}
      </header>
      <div className="book-bar" data-shown={(settled && !booking) || undefined}>
        <BookLink />
      </div>
    </>
  );
}
