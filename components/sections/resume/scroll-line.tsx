"use client";

import { useEffect, useRef, useState } from "react";

const PIXELS_PER_SECOND = 45;
const PAUSE_MS = 900;

/**
 * Keeps text on one line. Text that doesn't fit ends in "…" and can be swiped;
 * while `active`, it also scrolls to its end and back once.
 */
export function ScrollLine({ text, active = false }: { text: string; active?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    const distance = el.scrollWidth - el.clientWidth;
    if (distance <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const travel = Math.max(600, (distance / PIXELS_PER_SECOND) * 1000);
    let start: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      start ??= now;
      const t = now - start - PAUSE_MS / 2;
      const back = t - travel - PAUSE_MS;
      const progress = back > 0 ? 1 - back / travel : t / travel;
      el.scrollLeft = distance * Math.min(1, Math.max(0, progress));
      if (back < travel) frame = requestAnimationFrame(step);
    });

    // A swipe takes over from the animation.
    const stop = () => cancelAnimationFrame(frame);
    el.addEventListener("pointerdown", stop);
    el.addEventListener("wheel", stop, { passive: true });
    return () => {
      stop();
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("wheel", stop);
      el.scrollLeft = 0;
    };
  }, [active]);

  return (
    <p
      ref={ref}
      tabIndex={-1}
      onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 0)}
      className={`mt-0.5 overflow-x-auto overflow-y-hidden overscroll-x-contain whitespace-nowrap text-sm text-foreground/85 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
        active ? "motion-reduce:whitespace-normal" : ""
      } ${scrolled ? "text-clip" : "text-ellipsis"}`}
    >
      {text}
    </p>
  );
}
