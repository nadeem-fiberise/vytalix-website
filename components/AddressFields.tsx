"use client";

import { useEffect, useRef, useState } from "react";
import { isPincode } from "@/lib/careers";

type Status = "idle" | "invalid" | "loading" | "found" | "notFound" | "failed";
type Place = { city: string; district: string; state: string };

const HINTS: Record<Status, string> = {
  idle: "Enter 6 digits to fill in the city, district and state.",
  invalid: "This is not a valid pincode. Check the digits.",
  loading: "Finding the city, district and state…",
  found: "Filled in from the pincode. You can edit the city and district.",
  notFound: "We could not find this pincode. Check it or use a nearby one.",
  failed: "The lookup did not work. Re-enter the pincode to try again.",
};

const EMPTY: Place = { city: "", district: "", state: "" };

/** Address line and pincode, with the city, district and state looked up. City and district can be edited once found. */
export default function AddressFields({ label }: { label: string }) {
  const [pincode, setPincode] = useState("");
  const [place, setPlace] = useState<Place>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const lookupRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => lookupRef.current?.abort(), []);

  // The browser then refuses to send the form until the pincode has been found.
  useEffect(() => {
    inputRef.current?.setCustomValidity(status === "found" || pincode === "" ? "" : HINTS[status]);
  }, [status, pincode]);

  async function onPincodeChange(input: string) {
    const next = input.replace(/\D/g, "").slice(0, 6);
    if (next === pincode && status !== "failed") return;
    lookupRef.current?.abort();
    setPincode(next);
    setPlace(EMPTY);
    if (!isPincode(next)) {
      setStatus(next.length === 6 ? "invalid" : "idle");
      return;
    }

    const controller = new AbortController();
    lookupRef.current = controller;
    setStatus("loading");
    try {
      const response = await fetch(`/api/pincode/${next}`, { signal: controller.signal });
      if (response.status === 404) {
        if (!controller.signal.aborted) setStatus("notFound");
        return;
      }
      if (!response.ok) throw new Error("Pincode lookup failed");
      const found = (await response.json()) as Place;
      if (controller.signal.aborted) return;
      setPlace(found);
      setStatus("found");
    } catch {
      if (!controller.signal.aborted) setStatus("failed");
    }
  }

  const isProblem = status === "invalid" || status === "notFound" || status === "failed";

  return (
    <fieldset className="grid w-full min-w-0 gap-4 sm:col-span-2 sm:grid-cols-2">
      <legend className="sr-only">{label}</legend>
      <label className="grid content-start gap-1.5 text-sm font-medium sm:col-span-2">
        {label} line 1
        <input name="addressLine1" required maxLength={300} autoComplete="address-line1" placeholder="Building, street and area" className="site-input" />
      </label>
      <label className="grid content-start gap-1.5 text-sm font-medium">
        Pincode
        <input
          ref={inputRef}
          name="pincode"
          required
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="6-digit pincode"
          value={pincode}
          onChange={(event) => onPincodeChange(event.target.value)}
          aria-describedby="address-pincode-hint"
          className="site-input"
        />
      </label>
      <PlaceField label="City" name="city" value={place.city} locked={status !== "found"} onChange={(city) => setPlace((current) => ({ ...current, city }))} />
      <PlaceField label="District" name="district" value={place.district} locked={status !== "found"} onChange={(district) => setPlace((current) => ({ ...current, district }))} />
      <PlaceField label="State" value={place.state} locked />
      <p id="address-pincode-hint" aria-live="polite" className={`-mt-2 text-[13px] leading-5 sm:col-span-2 ${isProblem ? "text-[#8d2f3d]" : "text-muted"}`}>
        {HINTS[status]}
      </p>
    </fieldset>
  );
}

function PlaceField({
  label,
  name,
  value,
  locked,
  onChange,
}: {
  label: string;
  name?: string;
  value: string;
  locked: boolean;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="grid content-start gap-1.5 text-sm font-medium">
      {label}
      <input
        name={name}
        value={value}
        readOnly={locked}
        required={!locked}
        tabIndex={locked ? -1 : undefined}
        maxLength={120}
        placeholder={locked ? "Filled from pincode" : `Enter the ${label.toLowerCase()}`}
        onChange={(event) => onChange?.(event.target.value)}
        className={`site-input ${locked ? "cursor-default bg-[#f1f1f2]!" : ""}`}
      />
    </label>
  );
}
