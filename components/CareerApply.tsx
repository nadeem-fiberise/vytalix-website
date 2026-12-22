"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import SelectField from "@/components/SelectField";
import { CAREER_DEPARTMENTS, isInHandSalary, isNoticeDays, isPincode } from "@/lib/careers";

type PincodeStatus = "idle" | "invalid" | "loading" | "found" | "notFound" | "failed";

type Toast = { kind: "success" | "error"; text: string } | null;

const MAX_BYTES = 5 * 1024 * 1024;

const PINCODE_HINTS: Record<PincodeStatus, string> = {
  idle: "Enter 6 digits to fill in your city and state.",
  invalid: "This is not a valid pincode. Check the digits.",
  loading: "Finding your city and state…",
  found: "City and state filled in from your pincode.",
  notFound: "We could not find this pincode. Check it or use a nearby one.",
  failed: "The lookup did not work. Re-enter your pincode to try again.",
};

export default function CareerApply() {
  const [toast, setToast] = useState<Toast>(null);
  const [busy, setBusy] = useState(false);
  const [fileName, setFileName] = useState("");
  const [department, setDepartment] = useState("");
  const [noticePeriod, setNoticePeriod] = useState("");
  const [inHandSalary, setInHandSalary] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<PincodeStatus>("idle");
  const lookupRef = useRef<AbortController | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function show(kind: "success" | "error", text: string) {
    setToast({ kind, text });
  }

  async function onPincodeChange(input: string) {
    const next = input.replace(/\D/g, "").slice(0, 6);
    if (next === pincode) return;
    lookupRef.current?.abort();
    setPincode(next);
    setCity("");
    setState("");
    if (!isPincode(next)) {
      setPincodeStatus(next.length === 6 ? "invalid" : "idle");
      return;
    }

    const controller = new AbortController();
    lookupRef.current = controller;
    setPincodeStatus("loading");
    try {
      const response = await fetch(`/api/pincode/${next}`, { signal: controller.signal });
      if (response.status === 404) {
        if (!controller.signal.aborted) setPincodeStatus("notFound");
        return;
      }
      if (!response.ok) throw new Error("Pincode lookup failed");
      const place = (await response.json()) as { city: string; state: string };
      if (controller.signal.aborted) return;
      setCity(place.city);
      setState(place.state);
      setPincodeStatus("found");
    } catch {
      if (!controller.signal.aborted) setPincodeStatus("failed");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const resume = data.get("resume");

    if (!department) {
      show("error", "Select the department you are applying for.");
      return;
    }
    if (!isNoticeDays(noticePeriod)) {
      show("error", "Enter your notice period in days, up to 99.");
      return;
    }
    if (!isInHandSalary(inHandSalary)) {
      show("error", "Enter your current in-hand salary.");
      return;
    }
    if (!isPincode(pincode)) {
      show("error", "Enter the 6-digit pincode where you currently live.");
      return;
    }
    if (pincodeStatus !== "found") {
      show("error", PINCODE_HINTS[pincodeStatus]);
      return;
    }
    if (!(resume instanceof File) || resume.size === 0) {
      show("error", "Upload your resume as a PDF before applying.");
      return;
    }
    if (!resume.name.toLowerCase().endsWith(".pdf") || (resume.type && resume.type !== "application/pdf")) {
      show("error", "Only PDF resumes are accepted.");
      return;
    }
    if (resume.size > MAX_BYTES) {
      show("error", "The resume must be 5 MB or smaller.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/careers", { method: "POST", body: data });
      const payload = (await response.json().catch(() => null)) as { error?: string; message?: string } | null;
      if (!response.ok) {
        show("error", payload?.error || "The resume could not be uploaded. Please try again.");
        return;
      }
      form.reset();
      setFileName("");
      setDepartment("");
      setNoticePeriod("");
      setInHandSalary("");
      setPincode("");
      setCity("");
      setState("");
      setPincodeStatus("idle");
      show("success", payload?.message || "Resume uploaded. We have received your application.");
    } catch {
      show("error", "The resume could not be uploaded. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 max-sm:p-5 shadow-[0_20px_60px_rgba(20,20,22,0.06)] md:p-8">
        <h2 className="text-2xl font-semibold tracking-tight">Upload your resume</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Choose the department you are applying for, then send a PDF resume. The Noida team will review it.
        </p>

        <div className="mt-5 rounded-2xl bg-[#f6eef1] px-4 py-4 text-sm leading-6 text-ink">
          <p className="font-semibold text-ink">Resume upload instructions</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Upload one resume only, and only in PDF format.</li>
            <li>The file must be 5 MB or smaller.</li>
            <li>Do not upload a password-protected, scanned-as-image-only, or renamed Word file.</li>
            <li>Name the file with your full name, for example Priya-Sharma-Resume.pdf.</li>
            <li>Include your phone number and email on the resume itself.</li>
          </ul>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium">
            Full name
            <input name="fullName" required className="site-input" autoComplete="name" />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Email
            <input name="email" type="email" required className="site-input" autoComplete="email" />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Phone
            <input name="phone" type="tel" required className="site-input" autoComplete="tel" />
          </label>
          <div className="grid gap-1.5 text-sm font-medium">
            Department applying for
            <SelectField
              name="department"
              options={CAREER_DEPARTMENTS}
              placeholder="Select a department"
              value={department}
              onChange={setDepartment}
            />
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            Notice period
            <span className="relative">
              <input
                name="noticePeriod"
                required
                inputMode="numeric"
                autoComplete="off"
                maxLength={2}
                placeholder="00"
                aria-label="Notice period in days"
                className="site-input with-suffix"
                value={noticePeriod}
                onChange={(event) => setNoticePeriod(event.currentTarget.value.replace(/\D/g, "").slice(0, 2))}
              />
              <span className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-sm font-normal text-muted">
                days
              </span>
            </span>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Current in-hand Salary
            <span className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-5 flex items-center text-sm font-normal text-muted">₹</span>
              <input
                name="inHandSalary"
                required
                inputMode="numeric"
                autoComplete="off"
                placeholder="Amount"
                aria-label="Current in-hand salary in rupees"
                className="site-input with-prefix"
                value={inHandSalary}
                onChange={(event) => setInHandSalary(event.currentTarget.value.replace(/\D/g, "").slice(0, 8))}
              />
            </span>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Currently living in (pincode)
            <input
              name="pincode"
              required
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="6-digit pincode"
              className="site-input"
              value={pincode}
              onChange={(event) => onPincodeChange(event.currentTarget.value)}
            />
            <span aria-live="polite" className="font-normal text-muted">
              {PINCODE_HINTS[pincodeStatus]}
            </span>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            City / district
            <input
              readOnly
              placeholder="Filled from pincode"
              className="site-input cursor-not-allowed text-muted"
              value={city}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            State
            <input
              readOnly
              placeholder="Filled from pincode"
              className="site-input cursor-not-allowed text-muted"
              value={state}
            />
          </label>
          <label className="relative grid grid-cols-1 gap-1.5 text-sm font-medium md:col-span-2">
            Resume PDF
            <input
              ref={fileRef}
              name="resume"
              type="file"
              accept="application/pdf,.pdf"
              required
              className="peer sr-only"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                if (!file) {
                  setFileName("");
                  return;
                }
                if (!file.name.toLowerCase().endsWith(".pdf") || (file.type && file.type !== "application/pdf")) {
                  event.currentTarget.value = "";
                  setFileName("");
                  show("error", "Only PDF resumes are accepted.");
                  return;
                }
                if (file.size > MAX_BYTES) {
                  event.currentTarget.value = "";
                  setFileName("");
                  show("error", "The resume must be 5 MB or smaller.");
                  return;
                }
                setFileName(file.name);
              }}
            />
            <span className="site-input flex cursor-pointer items-center justify-between gap-3 py-2! pr-2! peer-focus-visible:border-burgundy peer-focus-visible:ring-3 peer-focus-visible:ring-burgundy/15">
              <span className={`min-w-0 truncate ${fileName ? "text-ink" : "font-normal text-[#8a8a8a]"}`}>
                {fileName || "No file selected"}
              </span>
              <span className="shrink-0 rounded-full bg-burgundy px-5 py-2 text-sm font-semibold text-white">
                {fileName ? "Change" : "Upload"}
              </span>
            </span>
            <span className="font-normal text-muted">PDF only, up to 5 MB.</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="mt-6 rounded-full bg-burgundy px-6 py-3.5 text-sm max-sm:w-full font-semibold text-white disabled:opacity-60"
        >
          {busy ? "Submitting…" : "Apply Now"}
        </button>
      </form>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 max-sm:left-4 top-24 z-[100] max-w-sm rounded-2xl px-4 py-3 text-sm font-medium text-white shadow-[0_16px_40px_rgba(0,0,0,0.18)] ${
            toast.kind === "success" ? "bg-[#1f6b45]" : "bg-[#8d2f3d]"
          }`}
        >
          {toast.text}
        </div>
      )}
    </>
  );
}
