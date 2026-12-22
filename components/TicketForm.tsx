"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import AddressFields from "@/components/AddressFields";
import { company } from "@/lib/content";
import { ISSUE_TYPES, REQUEST_TYPES, WARRANTY_ANSWERS, type RequestType } from "@/lib/ticket";

export default function TicketForm() {
  const [requestType, setRequestType] = useState<RequestType | null>(null);
  const [inWarranty, setInWarranty] = useState<(typeof WARRANTY_ANSWERS)[number] | null>(null);
  const [issueType, setIssueType] = useState<(typeof ISSUE_TYPES)[number] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const thanksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) thanksRef.current?.focus();
  }, [sent]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string; ticketId?: string } | null;
        setError(payload?.error || "Your ticket could not be created. Please try again.");
        return;
      }
      const payload = (await response.json().catch(() => null)) as { ticketId?: string } | null;
      setTicketId(payload?.ticketId ?? "");
      setSent(true);
    } catch {
      setError("Your ticket could not be created. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div ref={thanksRef} tabIndex={-1} role="status" className="py-6 text-center outline-none">
        <svg viewBox="0 0 48 48" aria-hidden className="mx-auto h-14 w-14 text-burgundy">
          <circle cx="24" cy="24" r="23" fill="currentColor" opacity="0.12" />
          <path d="m15 24.5 6.2 6.2L33.5 18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="mt-5 text-2xl font-semibold text-burgundy">Ticket created</p>
        {ticketId && <p className="mt-3 text-lg font-semibold tracking-wide text-ink">{ticketId}</p>}
        <p className="mx-auto mt-2 max-w-[36ch] text-[15px] leading-7 text-muted">
          We have received your ticket. Our support team will call you on the number you shared.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full min-w-0 flex-col gap-5">
      <div className="grid w-full grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
        <Field label="Name">
          <input name="name" required maxLength={120} autoComplete="name" className="site-input" />
        </Field>
        <Field label="Phone">
          <input
            name="phone"
            type="tel"
            required
            maxLength={24}
            autoComplete="tel"
            pattern="[+]?[0-9 \(\)\-]{10,20}"
            title="Enter a phone number with at least 10 digits"
            className="site-input"
          />
        </Field>
        <Field label="Device Serial Number">
          <input name="serialNumber" required maxLength={80} autoComplete="off" className="site-input" />
        </Field>
        <Field label="LOG Device ID" hint="Optional. Enter the last 4 digits.">
          <input
            name="logDeviceId"
            inputMode="numeric"
            maxLength={4}
            pattern="[0-9]{4}"
            title="Enter the last 4 digits, or leave this blank"
            placeholder="Last 4 digits"
            autoComplete="off"
            className="site-input"
          />
        </Field>
        <Field label="Hospital Name" className="sm:col-span-2">
          <input name="hospitalName" required maxLength={200} autoComplete="organization" className="site-input" />
        </Field>
      </div>

      <AddressFields label="Address" />

      <Choice legend="Service | Issue in device" name="requestType" options={REQUEST_TYPES} value={requestType} onSelect={setRequestType} />

      {requestType === "Service" && (
        <div key="service" className="demo-extra w-full min-w-0">
          <Choice legend="Device in warranty" name="inWarranty" options={WARRANTY_ANSWERS} value={inWarranty} onSelect={setInWarranty} />
        </div>
      )}

      {requestType === "Issue in device" && (
        <div key="issue" className="demo-extra w-full min-w-0">
          <Choice legend="Issue type" name="issueType" options={ISSUE_TYPES} value={issueType} onSelect={setIssueType} />
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-2xl bg-[#fbe9ea] px-4 py-3 text-sm leading-6 text-[#8d2f3d]">
          {error} You can also call <a href={`tel:${company.phoneTel}`} className="whitespace-nowrap underline">{company.phoneDisplay}</a>.
        </p>
      )}

      <button type="submit" disabled={busy} className="h-12 rounded-full bg-burgundy px-8 text-[15px] font-medium text-white transition hover:bg-[#6a2b40] disabled:opacity-60 sm:justify-self-start">
        {busy ? "Creating…" : "Create ticket"}
      </button>
    </form>
  );
}

function Field({ label, hint, className, children }: { label: string; hint?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`grid content-start gap-1.5 text-sm font-medium ${className ?? ""}`}>
      {label}
      {hint && <span className="text-[13px] font-normal leading-5 text-muted">{hint}</span>}
      {children}
    </label>
  );
}

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onSelect,
}: {
  legend: string;
  name: string;
  options: readonly T[];
  value: T | null;
  onSelect: (value: T) => void;
}) {
  const columns = options.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <fieldset className="w-full min-w-0">
      <legend className="text-sm font-medium">{legend}</legend>
      <div className={`mt-2 grid w-full grid-cols-1 gap-3 ${columns}`}>
        {options.map((option) => {
          const selected = value === option;
          return (
            <label
              key={option}
              className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-[15px] transition-colors ${
                selected ? "border-burgundy bg-paper font-medium text-burgundy" : "border-[#e4e4e4] bg-[#fafafa] text-ink hover:border-burgundy/50"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                required
                checked={selected}
                onChange={() => onSelect(option)}
                className="h-4 w-4 shrink-0 accent-burgundy outline-none"
              />
              <span className="min-w-0 leading-5">{option}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
