"use client";

import { useEffect, useRef } from "react";

/** Native wheel/touch scrolling and autoplay share the same scroll position. */
export function useAutoSlider<T extends HTMLElement>(resetKey: string | number, enabled = true) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const rail = ref.current;
    if (!rail || !enabled) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let touching = false;
    let resumeAt = performance.now() + 4000;
    const pause = () => { resumeAt = performance.now() + 4000; };
    const start = () => { touching = true; pause(); };
    const end = () => { touching = false; pause(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      pause();
    });
    observer.observe(rail);
    rail.addEventListener("wheel", pause, { passive: true });
    rail.addEventListener("scroll", pause, { passive: true });
    rail.addEventListener("pointerdown", start, { passive: true });
    window.addEventListener("pointerup", end, { passive: true });
    window.addEventListener("pointercancel", end, { passive: true });
    rail.addEventListener("keydown", pause);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || touching || reduced.matches || performance.now() < resumeAt) return;
      if (rail.querySelector('[data-paused="true"], [data-playing="true"], :focus-visible')) return;
      const max = rail.scrollWidth - rail.clientWidth;
      if (max < 2) return;
      const left = rail.getBoundingClientRect().left + rail.clientLeft;
      const cards = rail.querySelectorAll<HTMLElement>("[data-slider-item]");
      const next = Array.from(cards.length ? cards : rail.children as HTMLCollectionOf<HTMLElement>)
        .filter((item) => item.getClientRects().length && !item.closest('[aria-hidden="true"]'))
        .map((item) => item.getBoundingClientRect().left - left + rail.scrollLeft)
        .find((position) => position > rail.scrollLeft + 8);
      rail.scrollTo({ left: rail.scrollLeft >= max - 2 ? 0 : Math.min(next ?? max, max), behavior: "smooth" });
      pause();
    }, 250);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      rail.removeEventListener("wheel", pause);
      rail.removeEventListener("scroll", pause);
      rail.removeEventListener("pointerdown", start);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      rail.removeEventListener("keydown", pause);
    };
  }, [resetKey, enabled]);
  return ref;
}
