export const CONSENT_KEY = "vytalix_cookie_consent";
export const CONSENT_EVENT = "vytalix-cookie-settings";

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
};

export function readConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (typeof parsed.analytics !== "boolean") return null;
    return { necessary: true, analytics: parsed.analytics, updatedAt: parsed.updatedAt ?? "" };
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean) {
  const consent: CookieConsent = {
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };
  window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${CONSENT_KEY}=${analytics ? "all" : "necessary"}; path=/; max-age=${maxAge}; SameSite=Lax`;
  window.dispatchEvent(new Event("vytalix-consent-changed"));
  return consent;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
