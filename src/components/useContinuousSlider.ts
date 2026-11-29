"use client";

import { useEffect, useRef } from "react";

/** A constant-speed loop over two identical sets, retaining native touch scrolling. */
export function useContinuousSlider<T extends HTMLElement>(resetKey: string | number, enabled = true) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const rail = ref.current;
    if (!rail || !enabled) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousTime = 0;
    let position = rail.scrollLeft;
    let lastWritten = position;
    let cycleWidth = 0;
    let visible = false;
    let touching = false;

    const measure = () => {
      const first = rail.querySelector<HTMLElement>("[data-slider-item]");
      const duplicate = rail.querySelector<HTMLElement>("[data-cycle-start]");
      cycleWidth = first && duplicate ? duplicate.offsetLeft - first.offsetLeft : 0;
    };
    const resize = new ResizeObserver(measure);
    resize.observe(rail);
    measure();
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(rail);

    const start = () => { touching = true; };
    const end = () => { touching = false; };
    rail.addEventListener("pointerdown", start, { passive: true });
    window.addEventListener("pointerup", end, { passive: true });
    window.addEventListener("pointercancel", end, { passive: true });

    const tick = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      // Keep fractional pixels between frames and pick up manual scroll changes.
      if (rail.scrollLeft !== lastWritten) position = rail.scrollLeft;
      if (visible && !document.hidden && !touching && !reduced.matches && cycleWidth > 0 && !rail.querySelector(":focus-visible")) {
        position = (position + elapsed * 0.04) % cycleWidth;
        rail.scrollLeft = position;
      }
      lastWritten = rail.scrollLeft;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      rail.removeEventListener("pointerdown", start);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
  }, [resetKey, enabled]);

  return ref;
}
