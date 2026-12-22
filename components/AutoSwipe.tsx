"use client";

import { useEffect, useRef, type ReactNode } from "react";

const PHONE = "(max-width: 639.98px)";
const STEP_MS = 3500;
const PAUSE_AFTER_TOUCH_MS = 7000;

/**
 * A swipe row that moves on by itself on phones, one card every few seconds,
 * and goes back to the first card after the last. It waits while the row is
 * off screen, while someone is touching or has just touched it, while a card
 * has keyboard focus, and it stays still for people who ask for reduced motion.
 * On tablets and desktops the row is a normal grid and nothing moves.
 */
export default function AutoSwipe({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const phone = window.matchMedia(PHONE);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let pausedUntil = 0;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.6 });
    observer.observe(row);

    const pause = () => {
      pausedUntil = Date.now() + PAUSE_AFTER_TOUCH_MS;
    };
    row.addEventListener("pointerdown", pause, { passive: true });
    row.addEventListener("touchstart", pause, { passive: true });
    row.addEventListener("wheel", pause, { passive: true });

    const timer = window.setInterval(() => {
      if (!phone.matches || still.matches || !visible || document.hidden) return;
      const focused = document.activeElement;
      if (Date.now() < pausedUntil || (focused && row.contains(focused) && focused.matches(":focus-visible"))) return;
      const [first, second] = row.children as unknown as HTMLElement[];
      if (!first || !second) return;
      const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 8;
      if (atEnd) row.scrollTo({ left: 0, behavior: "smooth" });
      else row.scrollBy({ left: second.offsetLeft - first.offsetLeft, behavior: "smooth" });
    }, STEP_MS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      row.removeEventListener("pointerdown", pause);
      row.removeEventListener("touchstart", pause);
      row.removeEventListener("wheel", pause);
    };
  }, []);

  return (
    <ul ref={ref} tabIndex={0} aria-label={label} className={className}>
      {children}
    </ul>
  );
}
