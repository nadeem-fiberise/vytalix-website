"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import DemoForm from "@/components/DemoForm";
import type { DemoDevice } from "@/lib/demo";

const OPEN_EVENT = "vytalix:book-demo";

/** Opens the demo dialog. Without JavaScript it is a normal link to the form on the contact page. */
export function DemoLink({
  device,
  className,
  onClick,
  children,
}: {
  device?: DemoDevice;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <a
      href="/contact#demo"
      aria-haspopup="dialog"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: device }));
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}

export default function DemoDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sentRef = useRef(false);
  const [sent, setSent] = useState(false);
  const deviceRef = useRef<DemoDevice | undefined>(undefined);
  const [form, setForm] = useState<{ id: number; device?: DemoDevice }>({ id: 0 });

  useEffect(() => {
    const open = (event: Event) => {
      const device = (event as CustomEvent<DemoDevice | undefined>).detail;
      // Keep half-filled answers, unless the last request was sent or another device was picked.
      if (sentRef.current || (device && device !== deviceRef.current)) {
        sentRef.current = false;
        setSent(false);
        deviceRef.current = device;
        setForm((current) => ({ id: current.id + 1, device }));
      }
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const markSent = () => {
    sentRef.current = true;
    setSent(true);
  };

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="demo-dialog-title"
      className="demo-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[640px] overflow-y-auto overscroll-contain rounded-3xl bg-white text-ink shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
    >
      <div className="p-6 max-sm:p-5 md:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="demo-dialog-title" className="text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-burgundy">Book a Demo</h2>
            {!sent && <p className="mt-1.5 text-[15px] leading-6 text-muted">Share a few details and our team will call you.</p>}
          </div>
          <button type="button" onClick={close} aria-label="Close" className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink transition hover:bg-paper hover:text-burgundy">
            <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5"><path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>
        <DemoForm key={form.id} device={form.device} onSent={markSent} onDone={close} />
      </div>
    </dialog>
  );
}
