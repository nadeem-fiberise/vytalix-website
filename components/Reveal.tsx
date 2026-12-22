"use client";

import { type ReactNode, useEffect, useRef } from "react";

type Effect = "iris" | "lights" | "slide" | "focus" | "rise" | "journey" | "converge";

/**
 * Plays an opening transition once, when the block scrolls into view.
 * Content is only hidden after this effect runs, so it stays visible without JavaScript
 * or with reduced motion. The transitions live in globals.css under `.reveal-*`.
 */
export default function Reveal({ effect, className = "", children }: { effect: Effect; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "open";
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-${effect} ${className}`}>
      {children}
    </div>
  );
}
