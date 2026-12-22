"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const ink = "#1c1915";
const oxide = "#9a3b2f";

const breath = [
  "Holding",
  "the",
  "set",
  "tidal",
  "volume,",
  "oxygen,",
  "and",
  "alarm",
  "priority",
  "steady",
  "before",
  "the",
  "bedside",
  "has",
  "to",
  "change",
  "course.",
];

const figures = [
  { value: "24\"", label: "Multi-touch display, also offered at 15 inches" },
  { value: "3 hr", label: "Battery backup on the unit" },
  { value: "2 ml", label: "Neonatal tidal volume starts here, up to 100 ml" },
  { value: "1000+", label: "AgVa Pro installations across India" },
];

const wards = [
  {
    id: "icu",
    label: "Intensive care",
    kicker: "Invasive ventilation",
    body: "Pressure and volume modes sit on one screen with the waveforms, loops, and SpO2. V-TAS keeps the set tidal volume in pressure-controlled modes.",
    facts: ["PC-CMV · PC-SIMV · VC-CMV · VC-AC", "Adult tidal volume 200–2000 ml"],
    image: "/products/avac-pro/screen.png",
    alt: "AGVAC PRO screen in PC-SIMV with pressure, volume, and flow waveforms",
    width: 892,
    height: 1024,
  },
  {
    id: "emergency",
    label: "Emergency",
    kicker: "A unit that stays put",
    body: "The turbine carries a lifetime guarantee, the body is aluminium, and the battery covers up to three hours. Wheels lock so the ventilator stays at the bedside.",
    facts: ["45 kg · 152 × 46 × 42 cm", "Large alarm LED, visible across the unit"],
    image: "/products/avac-pro/alarm-led.jpg",
    alt: "AGVAC PRO with the alarm LED lit red above the display",
    width: 1400,
    height: 1102,
  },
  {
    id: "neonatal",
    label: "Neonatal",
    kicker: "Down to 2 ml",
    body: "A proximal sensor reads flow, pressure, and temperature close to the patient, with dead space under 1 ml and flow detection down to 0.01 L/min.",
    facts: ["Tidal volume 2–100 ml", "nCPAP · nBPAP · nHFNC"],
    image: "/products/avac-pro/neonatal-sensor.jpg",
    alt: "Proximal flow sensor: a small circuit board between two clear tubes",
    width: 1300,
    height: 965,
  },
  {
    id: "highflow",
    label: "High flow",
    kicker: "Invasive, NIV, and HFNC",
    body: "The same unit covers invasive modes, non-invasive CPAP/PS and PC-BPAP, high-flow nasal cannula, and AI-VENT.",
    facts: ["HFNC and nHFNC", "Closed-loop FiO2 from a SpO2 probe"],
    image: "/products/avac-pro/modes.png",
    alt: "Modes screen listing volume, pressure, NIV, and high-flow therapy",
    width: 945,
    height: 825,
  },
] as const;

const points = [
  {
    id: "display",
    index: "01",
    label: "Display",
    x: "48%",
    y: "18%",
    title: "24-inch multi-touch",
    body: "Waveforms, loops, and settings stay on one surface. A 15-inch display is the other option. Both take taps and gestures.",
  },
  {
    id: "alarm",
    index: "02",
    label: "Alarm",
    x: "47%",
    y: "7%",
    title: "Seen from across the room",
    body: "A large multi-colour LED bar shows alarm priority, so a warning is not left to a small icon on the screen.",
  },
  {
    id: "sensor",
    index: "03",
    label: "Sensing",
    x: "30%",
    y: "44%",
    title: "Proximal flow, pressure, temperature",
    body: "The sensor sits close to the patient. Dead space stays under 1 ml, and flow is read down to 0.01 L/min.",
  },
  {
    id: "turbine",
    index: "04",
    label: "Turbine",
    x: "44%",
    y: "60%",
    title: "Side-stream cooled, for life",
    body: "An independent cooling path keeps inspiratory gas near room temperature. The turbine is guaranteed for life, regardless of runtime.",
  },
] as const;

const menu = [
  { href: "#system", label: "System" },
  { href: "#range", label: "Range" },
  { href: "#settings", label: "Settings" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#monitor", label: "Monitor" },
  { href: "/contact#demo", label: "Book a demo" },
  { href: "/", label: "Main site" },
];

export default function VentilatorStage() {
  const breathRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lit, setLit] = useState(0);
  const [ward, setWard] = useState(0);
  const [point, setPoint] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLit(breath.length);
      return;
    }
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = breathRef.current;
        if (!el) return;
        const total = el.offsetHeight - window.innerHeight;
        const passed = Math.min(Math.max(-el.getBoundingClientRect().top, 0), Math.max(total, 1));
        const next = Math.min(breath.length, Math.floor((passed / Math.max(total, 1)) * breath.length));
        setLit((current) => (current === next ? current : next));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const activeWard = wards[ward];
  const activePoint = points[point];

  return (
    <div className="bg-[#f3efe7] text-ink">
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 md:px-8">
        <Link href="/ventilator" className="flex items-center gap-3 bg-[#f3efe7]/80 px-2 py-1 backdrop-blur-sm">
          <Mark />
          <span className="text-[1.35rem] font-medium tracking-[-0.04em]">avac</span>
          <span className="hidden text-sm text-muted sm:inline">PRO ventilator</span>
        </Link>
        <button
          type="button"
          className="bg-[#1c1915] px-4 py-2 max-md:min-h-11 text-[13px] uppercase tracking-[0.18em] text-[#f3efe7]"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          Menu
        </button>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#1c1915] px-6 py-6 text-[#f3efe7] md:px-10">
          <div className="flex items-center justify-between">
            <p className="text-sm uppercase tracking-[0.22em] text-[#f3efe7]/60">AGVAC PRO</p>
            <button
              ref={closeRef}
              type="button"
              className="border border-[#f3efe7]/30 px-4 py-2 max-md:min-h-11 text-[13px] uppercase tracking-[0.18em]"
              onClick={() => setMenuOpen(false)}
            >
              Close
            </button>
          </div>
          <nav className="my-auto flex flex-col gap-2">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[clamp(2.2rem,6vw,4.5rem)] font-light leading-tight tracking-[-0.04em] hover:text-[#e7b2a8]"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <section className="relative flex min-h-svh flex-col overflow-hidden px-4 pb-8 pt-24 md:px-8">
        <p
          aria-hidden
          className="pointer-events-none absolute left-[-2vw] top-[18%] select-none text-[28vw] font-medium leading-none tracking-[-0.08em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(28,25,21,0.14)" }}
        >
          PRO
        </p>
        <div className="relative mx-auto flex w-full max-w-[1100px] flex-1 items-center justify-center">
          <img
            src="/products/avac-pro-angle.png"
            alt="AGVAC PRO ICU ventilator on lockable wheels, with a touch display"
            width={909}
            height={1016}
            className="relative z-10 h-[min(62vh,680px)] w-auto max-w-full object-contain"
          />
        </div>
        <div className="relative z-10 mt-auto flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h1 className="max-w-[16ch] text-[clamp(1.7rem,3vw,2.7rem)] font-medium leading-[1.15] tracking-[-0.035em]">
            Turbine ventilation for the ICU. One unit, from neonate to adult.
          </h1>
          <button
            type="button"
            className="inline-flex items-center gap-3 self-start max-md:min-h-11 text-[13px] uppercase tracking-[0.2em]"
            onClick={() => document.getElementById("breath")?.scrollIntoView({ behavior: "smooth" })}
          >
            Scroll
            <span className="relative h-8 w-px bg-[#1c1915]/30">
              <span className="scroll-cue absolute inset-x-0 top-0 h-full bg-[#9a3b2f]" />
            </span>
          </button>
        </div>
      </section>

      <section ref={breathRef} id="breath" className="relative h-[180vh] max-md:h-[150svh]">
        <div className="sticky top-0 flex h-svh items-center px-4 md:px-10">
          <p className="max-w-[16ch] text-[clamp(2.1rem,5vw,4.6rem)] font-light leading-[1.12] tracking-[-0.045em] md:max-w-[18ch]">
            {breath.map((word, index) => (
              <span key={`${word}-${index}`} className={index < lit ? "text-ink" : "text-[#d3d4d8]"}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section id="system" className="scroll-mt-20 border-t border-[#1c1915]/10 px-4 py-20 max-md:py-14 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-end gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[13px] uppercase tracking-[0.22em] text-[#9a3b2f]">01 — System</p>
            <h2 className="mt-4 text-[clamp(4rem,10vw,7.5rem)] font-light leading-[0.86] tracking-[-0.06em]">
              System
            </h2>
            <p className="mt-8 max-w-[38ch] text-lg leading-8 text-ink">
              A side-stream cooled turbine, a proximal flow sensor, and an H13 HEPA filter, in an aluminium body with lockable wheels.
            </p>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                ["Life", "Turbine guarantee, regardless of runtime"],
                ["< 1 ml", "Dead space at the proximal sensor"],
                ["H13", "HEPA filter on the gas path"],
              ].map(([title, detail]) => (
                <div key={title} className="border-t border-[#1c1915]/15 pt-3">
                  <dt className="text-2xl font-medium tracking-[-0.04em]">{title}</dt>
                  <dd className="mt-2 text-sm leading-6 text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="bg-white">
            <img
              src="/products/avac-pro/turbine.png"
              alt="Turbine blower in a clear housing"
              width={1024}
              height={878}
              className="h-auto w-full object-contain"
            />
            <figcaption className="px-5 py-4 text-sm text-muted">
              Inspiratory gas stays near room temperature. The blower is built for a short rise time.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="range" className="scroll-mt-20 bg-[#1c1915] px-4 py-20 max-md:py-14 text-[#f3efe7] md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((figure) => (
            <div key={figure.value} className="border-t border-[#f3efe7]/20 pt-5">
              <p className="text-[clamp(3.2rem,6vw,5rem)] font-light leading-none tracking-[-0.05em]">{figure.value}</p>
              <p className="mt-4 max-w-[22ch] text-sm leading-6 text-[#f3efe7]/70">{figure.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="settings" className="scroll-mt-20 px-4 py-20 max-md:py-14 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-[13px] uppercase tracking-[0.22em] text-[#9a3b2f]">02 — Settings</p>
            <h2 className="mt-4 text-[clamp(4rem,10vw,7.5rem)] font-light leading-[0.86] tracking-[-0.06em]">
              Wards
            </h2>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Care settings">
              {wards.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={index === ward}
                  className={`px-4 py-2 max-md:min-h-11 text-[13px] uppercase tracking-[0.16em] ${
                    index === ward ? "bg-[#1c1915] text-[#f3efe7]" : "bg-transparent text-ink ring-1 ring-[#1c1915]/20"
                  }`}
                  onClick={() => setWard(index)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="mt-8 text-[13px] uppercase tracking-[0.2em] text-[#9a3b2f]">{activeWard.kicker}</p>
            <p className="mt-3 max-w-[42ch] text-lg leading-8">{activeWard.body}</p>
            <ul className="mt-6 space-y-2 text-sm text-ink">
              {activeWard.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
          <figure className="flex min-h-[420px] max-md:min-h-0 items-center justify-center bg-white p-6 lg:min-h-[560px]">
            <img
              key={activeWard.id}
              src={activeWard.image}
              alt={activeWard.alt}
              width={activeWard.width}
              height={activeWard.height}
              className="max-h-[520px] w-auto max-w-full object-contain"
            />
          </figure>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-20 border-t border-[#1c1915]/10 px-4 py-20 max-md:py-14 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[13px] uppercase tracking-[0.22em] text-[#9a3b2f]">03 — Capabilities</p>
            <h2 className="mt-4 text-[clamp(3.4rem,8vw,6rem)] font-light leading-[0.88] tracking-[-0.06em]">
              At the bedside
            </h2>
            <div className="mt-8 flex flex-col" role="tablist" aria-label="Ventilator capabilities">
              {points.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={index === point}
                  className={`flex items-baseline gap-4 border-t border-[#1c1915]/15 py-4 text-left ${
                    index === point ? "text-ink" : "text-muted"
                  }`}
                  onClick={() => setPoint(index)}
                >
                  <span className="w-8 text-[12px] tracking-[0.16em]">{item.index}</span>
                  <span className="text-2xl font-medium tracking-[-0.03em]">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-6 border-l-2 pl-4" style={{ borderColor: oxide }}>
              <p className="text-lg font-medium tracking-[-0.03em]">{activePoint.title}</p>
              <p className="mt-2 max-w-[42ch] text-[15px] leading-7 text-ink">{activePoint.body}</p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <img
              src="/products/avac-pro-angle.png"
              alt="AGVAC PRO with callouts for the display, alarm, sensor, and turbine"
              width={909}
              height={1016}
              className="h-auto w-full"
            />
            {points.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="absolute grid h-8 w-8 max-md:h-11 max-md:w-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
                style={{ left: item.x, top: item.y }}
                aria-label={`Show ${item.label}`}
                aria-pressed={index === point}
                onClick={() => setPoint(index)}
              >
                <span
                  className={`block h-3.5 w-3.5 rounded-full border-2 ${
                    index === point ? "scale-125 border-[#9a3b2f] bg-[#9a3b2f]" : "border-[#1c1915] bg-[#f3efe7]"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="monitor" className="scroll-mt-20 bg-white px-4 py-20 max-md:py-14 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2">
          <figure>
            <img
              src="/products/avac-pro/screen.png"
              alt="Monitoring view with SpO2 98, respiratory rate 20, PEEP 3, and FiO2 21"
              width={892}
              height={1024}
              className="mx-auto h-auto max-h-[640px] w-auto"
            />
          </figure>
          <div>
            <p className="text-[13px] uppercase tracking-[0.22em] text-[#9a3b2f]">04 — Monitor</p>
            <h2 className="mt-4 text-[clamp(3.4rem,7vw,5.5rem)] font-light leading-[0.9] tracking-[-0.06em]">
              One screen for the breath
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-8 text-ink">
              Pressure, volume, and flow stay in view with SpO2 and heart rate. FiO2 can follow a range set by the team when a SpO2 probe is connected.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-3 text-sm max-sm:grid-cols-2 sm:grid-cols-2">
              {["PC-CMV", "PC-SIMV", "PSV", "VC-CMV", "VC-AC", "CPAP/PS", "HFNC", "AI-VENT"].map((mode) => (
                <li key={mode} className="border-t border-[#1c1915]/10 pt-2">
                  {mode}
                </li>
              ))}
            </ul>
            <Link
              href="/products/avac-pro"
              className="mt-10 inline-flex h-12 items-center bg-[#1c1915] px-6 text-[13px] uppercase tracking-[0.16em] text-[#f3efe7]"
            >
              Full specifications
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#1c1915] px-4 py-24 text-[#f3efe7] md:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[12ch] text-[clamp(3rem,7vw,5.6rem)] font-light leading-[0.92] tracking-[-0.05em]">
            See it at the bedside.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact#demo" className="inline-flex h-12 items-center justify-center bg-[#f3efe7] px-6 text-[13px] uppercase tracking-[0.16em] text-ink">
              Book a demo
            </Link>
            <a href="tel:+917330405060" className="inline-flex h-12 items-center justify-center border border-[#f3efe7]/30 px-6 text-[13px] uppercase tracking-[0.16em]">
              +91 73304 05060
            </a>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-t border-[#f3efe7]/10 bg-[#1c1915] py-4 text-[#f3efe7]/70">
        <div className="vent-ticker flex w-max text-[13px] uppercase tracking-[0.28em]">
          {Array.from({ length: 2 }).map((_, copy) => (
            <p key={copy} className="flex gap-10 pr-10">
              <span>AGVAC PRO</span>
              <span>Adult</span>
              <span>Paediatric</span>
              <span>Neonatal</span>
              <span>Noida</span>
              <span>Vytalix Medical</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
      <rect x="1.5" y="1.5" width="29" height="29" rx="7" fill="none" stroke={ink} strokeWidth="1.4" />
      <path
        d="M6 18.5h5.2l1.8-5.2 2.8 10.2 2.1-5h7.6"
        fill="none"
        stroke={oxide}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
