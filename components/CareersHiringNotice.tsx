"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * A bar at the bottom of the careers page, in the same style as the cookie bar.
 * It does not block the page. When the cookie bar is open, it sits just above it.
 */
export function CareersHiringNoticeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <section
      aria-labelledby="careers-hiring-notice-title"
      style={{ bottom: "var(--cookie-banner-h, 0px)" }}
      className="fixed inset-x-0 z-[89] border-t border-line bg-white text-ink shadow-[0_-12px_40px_rgba(128,52,78,0.14)]"
    >
      <div className="mx-auto flex max-w-[1440px] gap-6 px-5 py-4 max-md:flex-col max-md:gap-4 md:items-center md:justify-between md:px-8">
        <div className="flex gap-3.5">
          <span aria-hidden className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper text-burgundy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M12 3 2.5 20h19L12 3z" />
              <path d="M12 10v4M12 17h.01" />
            </svg>
          </span>
          <div>
            <h2 id="careers-hiring-notice-title" className="text-sm font-semibold text-burgundy">
              Important notice: Vytalix Medical never requests payment for job opportunities
            </h2>
            <p className="mt-1 max-w-[110ch] text-[13px] leading-5">
              Kindly note that Vytalix Medical never asks for payment or fees for a job offer and thus we recommend not to engage with any such party requesting payment on behalf of Vytalix Medical and report to the local authorities as needed. For genuine job opportunities and official communications kindly check the Vytalix Medical website and careers page.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="shrink-0 rounded-full bg-burgundy px-7 py-2.5 text-[12px] font-medium uppercase tracking-[0.06em] text-white hover:bg-[#6a2b40] max-md:min-h-11 max-md:w-full md:ml-auto"
        >
          OK, understood
        </button>
      </div>
    </section>
  );
}

export function CareersHiringNoticeBanner() {
  return (
    <div className="border-t border-burgundy/10 bg-[#efe6ea]">
      <div className="mx-auto max-w-[1440px] px-6 py-5 lg:px-10">
        <p className="max-w-[92ch] text-[14px] leading-7 italic text-ink">
          Kindly note that Vytalix Medical never asks for payment or fees for a job offer and thus we recommend not to engage with any such party requesting payment on behalf of Vytalix Medical and report to the local authorities as needed. For genuine job opportunities and official communications kindly check the Vytalix Medical website and{" "}
          <Link href="/careers" className="font-medium text-burgundy underline decoration-burgundy/30 underline-offset-2 hover:decoration-burgundy">
            careers page
            <span aria-hidden className="ml-1 inline-block align-middle text-[11px]">
              ↗
            </span>
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
