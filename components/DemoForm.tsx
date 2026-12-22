"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import AddressFields from "@/components/AddressFields";
import { company } from "@/lib/content";
import { CUSTOMER_TYPES, type CustomerType, DEMO_DEVICES, type DemoDevice, MAX_QUANTITY } from "@/lib/demo";

export default function DemoForm({
  device,
  onSent,
  onDone,
}: {
  device?: DemoDevice;
  onSent?: () => void;
  onDone?: () => void;
}) {
  const [customerType, setCustomerType] = useState<CustomerType | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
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
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        setError(payload?.error || "Your request could not be sent. Please try again.");
        return;
      }
      setSent(true);
      onSent?.();
    } catch {
      setError("Your request could not be sent. Check your connection and try again.");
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
        <p className="mt-5 text-2xl font-semibold text-burgundy">Thank you</p>
        <p className="mx-auto mt-2 max-w-[36ch] text-[15px] leading-7 text-muted">
          We have received your demo request. Our team will call you on the number you shared.
        </p>
        {onDone && (
          <button type="button" onClick={onDone} className="mt-6 h-12 rounded-full bg-burgundy px-8 text-[15px] font-medium text-white transition hover:bg-[#6a2b40]">
            Done
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <Choice legend="Device type" name="device" options={DEMO_DEVICES} initial={device} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name"><input name="name" required maxLength={120} autoComplete="name" className="site-input" /></Field>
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
      </div>

      <Choice legend="I am a" name="customerType" options={CUSTOMER_TYPES} onSelect={setCustomerType} />

      {customerType === "Hospital Admin" && (
        <div key="hospital" className="demo-extra grid gap-4 sm:grid-cols-2">
          <Field label="Hospital name"><input name="hospitalName" required maxLength={200} autoComplete="organization" className="site-input" /></Field>
          <Field label="Designation"><input name="designation" required maxLength={120} autoComplete="organization-title" className="site-input" /></Field>
          <AddressFields label="Hospital address" />
        </div>
      )}

      {customerType === "Dealer" && (
        <div key="dealer" className="demo-extra grid gap-4 sm:grid-cols-2">
          <Field label="Business name"><input name="businessName" required maxLength={200} autoComplete="organization" className="site-input" /></Field>
          <Field label="Quantity of devices"><input name="quantity" type="number" inputMode="numeric" required min={1} max={MAX_QUANTITY} step={1} className="site-input" /></Field>
          <AddressFields label="Business address" />
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-2xl bg-[#fbe9ea] px-4 py-3 text-sm leading-6 text-[#8d2f3d]">
          {error} You can also call <a href={`tel:${company.phoneTel}`} className="whitespace-nowrap underline">{company.phoneDisplay}</a>.
        </p>
      )}

      <button type="submit" disabled={busy} className="h-12 rounded-full bg-burgundy px-8 text-[15px] font-medium text-white transition hover:bg-[#6a2b40] disabled:opacity-60 sm:justify-self-start">
        {busy ? "Sending…" : "Request demo"}
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid content-start gap-1.5 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function Choice<T extends string>({
  legend,
  name,
  options,
  initial,
  onSelect,
}: {
  legend: string;
  name: string;
  options: readonly T[];
  initial?: T;
  onSelect?: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-2 sm:gap-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-[#e4e4e4] bg-[#fafafa] px-3 text-sm sm:gap-2.5 sm:px-4 sm:text-[15px] transition-colors hover:border-burgundy/50 has-checked:border-burgundy has-checked:bg-paper has-checked:font-medium has-checked:text-burgundy has-focus-visible:ring-3 has-focus-visible:ring-burgundy/20"
          >
            <input
              type="radio"
              name={name}
              value={option}
              required
              defaultChecked={option === initial}
              onChange={() => onSelect?.(option)}
              className="h-4 w-4 shrink-0 accent-burgundy outline-none"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
