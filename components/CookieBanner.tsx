"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CONSENT_EVENT, readConsent, writeConsent } from "@/lib/consent";

export default function CookieBanner() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  // Publish the bar's height, so other bottom bars (the careers notice) can sit just above it.
  useEffect(() => {
    const node = bar.current;
    const root = document.documentElement;
    if (!node) return;
    const observer = new ResizeObserver(() => root.style.setProperty("--cookie-banner-h", `${node.offsetHeight}px`));
    observer.observe(node);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--cookie-banner-h");
    };
  }, [ready, visible]);

  useEffect(() => {
    const saved = readConsent();
    setVisible(!saved);
    setAnalytics(saved?.analytics ?? false);
    setReady(true);

    const open = () => {
      const current = readConsent();
      setAnalytics(current?.analytics ?? false);
      setSettings(true);
      setVisible(true);
    };
    window.addEventListener(CONSENT_EVENT, open);
    return () => window.removeEventListener(CONSENT_EVENT, open);
  }, []);

  if (!ready || !visible) return null;

  const acceptAll = () => {
    writeConsent(true);
    setSettings(false);
    setVisible(false);
  };

  const saveSettings = () => {
    writeConsent(analytics);
    setSettings(false);
    setVisible(false);
  };

  return (
    <div ref={bar} className="fixed inset-x-0 bottom-0 z-[90] border-t border-line bg-white text-ink shadow-[0_-12px_40px_rgba(128,52,78,0.14)]">
      {settings ? (
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-5 md:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Cookie settings</p>
              <p className="mt-1 max-w-[62ch] text-[13px] leading-5 text-muted">
                Necessary cookies keep the site working. Optional cookies are used only if you allow them.
              </p>
            </div>
            <button type="button" className="text-sm text-muted hover:text-burgundy max-md:-my-2 max-md:min-h-11 max-md:px-2" onClick={() => setSettings(false)}>
              Close
            </button>
          </div>
          <label className="flex items-center justify-between gap-4 border-t border-line pt-4 text-sm">
            <span>
              Necessary
              <span className="mt-1 block text-[12px] text-muted">Always on. Stores this consent choice.</span>
            </span>
            <input type="checkbox" checked disabled className="h-4 w-4 shrink-0 max-md:h-5 max-md:w-5 accent-burgundy" />
          </label>
          <label className="flex items-center justify-between gap-4 border-t border-line pt-4 text-sm">
            <span>
              Analytics
              <span className="mt-1 block text-[12px] text-muted">Helps measure how the site is used. Off unless you allow it.</span>
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
              className="h-4 w-4 shrink-0 max-md:h-5 max-md:w-5 accent-burgundy"
            />
          </label>
          <div className="flex flex-wrap justify-end gap-3 max-sm:*:min-h-11 max-sm:*:flex-1 max-sm:*:px-2">
            <button type="button" onClick={saveSettings} className="rounded-full border border-burgundy px-5 py-2.5 text-[12px] text-burgundy font-medium uppercase tracking-[0.08em]">
              Save settings
            </button>
            <button type="button" onClick={acceptAll} className="rounded-full bg-burgundy px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-white">
              Accept all cookies
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[920px] text-[13px] leading-5">
            We use cookies to provide core website functionality and analyze site usage, enable social media features and provide tailored content and ads. You can review, modify or withdraw your consent at any time.{" "}
            <Link href="/privacy" className="text-burgundy underline underline-offset-2">
              Read our Privacy Policy.
            </Link>
          </p>
          <div className="flex shrink-0 items-center gap-3 max-sm:*:min-h-11 max-sm:*:flex-1 max-sm:*:px-2">
            <button
              type="button"
              onClick={acceptAll}
              className="rounded-full bg-burgundy px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-white"
            >
              Accept all cookies
            </button>
            <button
              type="button"
              onClick={() => setSettings(true)}
              className="rounded-full border border-burgundy px-5 py-2.5 text-[13px] text-burgundy"
            >
              Cookies Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
