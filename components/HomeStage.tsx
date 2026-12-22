"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DecadeSection from "@/components/DecadeSection";
import FutureProducts from "@/components/FutureProducts";
import Reveal from "@/components/Reveal";

type Slide = {
  id: string;
  product: string;
  line: string[];
  href: string;
  src: string;
  title: string;
  renderSide: "left" | "right";
  frame: string;
};

const ventilatorSlide: Slide = {
  id: "breath",
  product: "AGVAC PRO",
  line: ["Smarter", "ventilation.", "Greater", "control."],
  href: "/products/avac-pro",
  src: "/models/side-render.html",
  title: "AGVAC PRO ventilator, side view with a live screen",
  renderSide: "right",
  frame: "aspect-[1318/1418] w-[clamp(190px,calc((100svh-400px)*0.93),88vw)] md:w-[min(40vw,540px)]",
};

const suctionSlide: Slide = {
  id: "suction",
  product: "AGVAC SUCTION",
  line: ["Precise", "suction.", "Clearer", "view."],
  href: "/products/agvac-suction",
  src: "/models/suction-side-render.html",
  title: "AGVAC suction pump, side view with filling jars",
  renderSide: "left",
  frame: "aspect-[4/5] w-[clamp(180px,calc((100svh-400px)*0.8),84vw)] md:w-[min(42vw,540px,64svh)]",
};

const reach = [
  { value: "20,000+", label: "installations across India" },
  { value: "10+ Years", label: "of work" },
  { value: "PAN India", label: "network" },
  { value: "Clinically Tested", label: "built for critical care" },
];

// From the neonatal column of the AGVAC PRO specifications.
const neonateFacts = [
  { value: "2 ml", label: "Smallest tidal volume" },
  { value: "0.1 LPM", label: "Finest flow trigger" },
  { value: "100 / min", label: "Highest respiratory rate" },
];

export default function HomeStage() {
  return (
    <>
      <Opening />

      <ProductSlide slide={ventilatorSlide} />

      <Reach />

      <ProductSlide slide={suctionSlide} />

      <CovidResponse />

      <ManufacturingFacility />

      <NeonateCare />

      <DecadeSection />

      <FutureProducts />

      <section id="testimonials" className="bg-[#f6f3f4] px-6 py-24 max-md:py-10 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[920px]">
          <p className="text-center text-[12px] font-medium uppercase tracking-[0.42em] text-[#9a8b90]">Testimonials</p>
          <figure className="mt-12">
            <blockquote className="text-center text-[clamp(1.45rem,2.4vw,2rem)] font-medium leading-snug tracking-[-0.03em] text-ink">
              <span className="mr-1 text-burgundy" aria-hidden>“</span>
              The AgVa ventilators were of real help through the COVID pandemic, and the department kept them in continuous use for more than six months.
            </blockquote>
            <figcaption className="mt-10 text-center">
              <p className="text-lg font-semibold tracking-[-0.02em]">Dr. Praveen Aggarwal</p>
              <p className="mt-1 text-sm leading-6 text-muted">Professor and Head, Department of Emergency Medicine</p>
              <p className="mt-1 text-sm font-medium tracking-[0.14em] text-burgundy">AIIMS, NEW DELHI</p>
            </figcaption>
          </figure>
          <p className="mx-auto mt-14 max-w-md border-t border-burgundy/15 pt-6 text-center text-sm leading-6 text-muted">
            24 ventilators in the Department of Emergency Medicine.
          </p>
          <div className="mx-auto mt-12 max-w-[860px] overflow-hidden bg-white shadow-[0_18px_50px_rgba(36,24,28,0.08)]">
            <Image
              src="/testimonials/aiims-certificate.png"
              alt="Certificate of AGVA Ventilator performance from Dr. Praveen Aggarwal, AIIMS New Delhi"
              width={1024}
              height={517}
              className="h-auto w-full"
            />
          </div>
          <p className="mt-5 text-center md:hidden">
            <a href="/testimonials/aiims-certificate.png" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[15px] font-medium text-burgundy underline underline-offset-4">
              Open the certificate full size
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

function Opening() {
  const [deviceReady, setDeviceReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDeviceReady(true);
      return;
    }
    const fallback = window.setTimeout(() => setDeviceReady(true), 1200);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <section className={`hero-intro relative flex min-h-[calc(100svh-76px)] flex-col overflow-hidden max-md:min-h-[min(calc(100svh-76px),138vw)] bg-[linear-gradient(180deg,#5c6b76_0%,#8fa0ac_26%,#c5d0d8_46%,#e4ebf0_62%,#f4f7f9_76%,#ffffff_88%,#ffffff_100%)] ${deviceReady ? "is-device" : ""}`}>
      <noscript>
        <style>{`.hero-copy,.hero-device{opacity:1!important}.hero-word{opacity:0.42!important}.hero-word,.hero-copy,.hero-device{animation:none!important}.hero-veil{display:none!important}`}</style>
      </noscript>
      <div className="hero-veil" aria-hidden />
      <p
        aria-hidden
        className="hero-word pointer-events-none absolute left-1/2 top-[6%] max-md:top-[13%] z-0 select-none whitespace-nowrap font-hero-word text-[38vw] max-md:text-[33vw] font-medium leading-[0.8] tracking-[-0.07em] text-white"
      >
        Vytalix
      </p>

      <iframe
        src="/models/pro-render-home.html"
        title="AGVAC PRO ventilator with a live screen"
        scrolling="no"
        onLoad={() => setDeviceReady(true)}
        className="hero-device absolute bottom-0 left-1/2 z-10 aspect-[1158/955] h-auto w-[min(74vh,720px)] max-w-[94vw] overflow-hidden border-0 bg-transparent max-md:bottom-[16.5%]"
      />

      <div className="hero-copy relative z-20 mt-auto hidden justify-end pb-7 md:flex md:px-10 lg:px-14">
        <a href="#breath" className="inline-flex items-center gap-3 text-[15px] text-ink">
          Scroll Down
          <span aria-hidden className="scroll-dots grid grid-cols-2 gap-1">
            <span className="h-1.5 w-1.5 bg-ink" />
            <span className="h-1.5 w-1.5 bg-ink" />
            <span className="h-1.5 w-1.5 bg-ink" />
            <span className="h-1.5 w-1.5 bg-ink" />
          </span>
        </a>
      </div>
    </section>
  );
}

function ProductSlide({ slide: { id, product, line, href, src, title, renderSide, frame } }: { slide: Slide }) {
  const fromLeft = renderSide === "left";
  const wordCount = line.length;
  const ref = useRef<HTMLElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLit(wordCount);
      if (slideRef.current) slideRef.current.style.transform = "translate3d(0,0,0)";
      return;
    }

    let frame = 0;
    const direction = fromLeft ? -1 : 1;
    let currentX = direction * window.innerWidth;
    let targetX = currentX;
    let last = performance.now();

    const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

    const measure = () => {
      const el = ref.current;
      const slide = slideRef.current;
      const host = slide?.parentElement;
      if (!el || !slide || !host) return;
      const rect = el.getBoundingClientRect();
      const hostRect = host.getBoundingClientRect();
      const view = window.innerHeight;
      const approach = Math.max(view - hostRect.top, 0);
      const afterPin = Math.max(76 - rect.top, 0);
      // Phones have less room beside the text, so the picture arrives sooner.
      const distance = window.innerWidth < 768 ? 0.72 : 1.18;
      const enter = Math.min(Math.max((approach + afterPin) / (view * distance), 0), 1);
      const travel = Math.max(Math.min(window.innerWidth * 0.7, 900), hostRect.width + 72);
      targetX = direction * (1 - smoother(enter)) * travel;

      const total = Math.max(el.offsetHeight - view, 1);
      const passed = Math.min(Math.max(-rect.top, 0), total);
      const textProgress = Math.min(Math.max((passed / total - 0.08) / 0.67, 0), 1);
      const next = Math.min(wordCount, Math.floor(textProgress * wordCount));
      setLit((current) => (current === next ? current : next));
    };

    const tick = (now: number) => {
      const slide = slideRef.current;
      if (!slide) return;
      const dt = Math.min(Math.max(now - last, 0), 320);
      last = now;
      const alpha = 1 - Math.exp(-dt / 190);
      currentX += (targetX - currentX) * alpha;
      if (Math.abs(targetX - currentX) < 0.08) currentX = targetX;
      slide.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
      frame = currentX === targetX ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    measure();
    currentX = targetX;
    if (slideRef.current) slideRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [fromLeft, wordCount]);

  return (
    <section ref={ref} id={id} className={`relative h-[190vh] overflow-x-clip bg-white max-md:h-auto ${id === "breath" ? "max-md:-mt-16" : ""}`}>
      <div className={`sticky top-[76px] flex h-[calc(100svh-76px)] items-start overflow-hidden px-6 pt-9 max-md:static max-md:h-auto max-md:flex-col max-md:px-6 max-md:pb-6 md:items-center md:px-12 md:pt-0 ${id === "breath" ? "max-md:pt-4" : "max-md:pt-12"}`}>
        <div className={`relative z-10 ${fromLeft ? "md:ml-[54%]" : ""}`}>
          <h2 className="mb-4 whitespace-nowrap text-[clamp(2.3rem,4.9vw,3rem)] font-bold lg:text-[clamp(3.3rem,5.2vw,5.5rem)] leading-[1.05] tracking-[-0.03em] text-burgundy md:mb-6 lg:mb-[30px]">{product}</h2>
          <p className="max-w-[12.5em] text-[clamp(1.4rem,3.2vw,3rem)] font-light uppercase leading-[1.5] tracking-[-0.02em]">
            {line.map((word, index) => (
              <span key={`${word}-${index}`} className={`transition-colors duration-500 ${index < lit ? "text-[#7c7d83]" : "text-[#d3d4d8]"}`}>
                {word}{" "}
              </span>
            ))}
          </p>
          <Link
            href={href}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-burgundy px-7 text-[15px] font-medium text-white transition hover:bg-[#6a2b40] md:mt-8 lg:mt-[42px]"
          >
            Explore Product
          </Link>
        </div>
        <div className={`pointer-events-none absolute bottom-5 md:bottom-auto md:top-1/2 md:-translate-y-1/2 max-md:static max-md:mt-4 max-md:flex max-md:w-full max-md:justify-center ${fromLeft ? "md:left-[3vw]" : "md:right-[3vw]"}`}>
          <div ref={slideRef} className={`will-change-transform ${fromLeft ? "[transform:translate3d(-100vw,0,0)]" : "[transform:translate3d(100vw,0,0)]"}`}>
            <iframe
              src={src}
              title={title}
              scrolling="no"
              className={`block h-auto border-0 bg-transparent max-md:[clip-path:inset(3px_0_0)] ${frame}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Reach() {
  return (
    <section aria-label="Installations across India" className="relative z-10 bg-burgundy px-6 py-5 text-white lg:px-12">
      <ul className="mx-auto grid max-w-[1320px] grid-cols-2 text-center lg:grid-cols-4">
        {reach.map((item) => (
          <li key={item.value} className="border-white/20 px-2 py-3 odd:border-r nth-[-n+2]:border-b lg:border-b-0! lg:px-4 lg:py-1 lg:not-last:border-r">
            <p className="whitespace-nowrap text-[clamp(1.2rem,2.2vw,2rem)] font-medium leading-tight tracking-[-0.03em]">{item.value}</p>
            <p className="mt-0.5 text-[13px] text-white/80 sm:text-sm">{item.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CovidResponse() {
  return (
    <section aria-labelledby="covid-title" className="bg-white px-6 py-16 max-md:py-10 md:px-12 md:py-20">
      <div className="text-center">
        <h2 id="covid-title" className="mx-auto text-[clamp(0.82rem,3.5vw,1.45rem)] font-light uppercase leading-[1.4] tracking-[0.06em] text-ink">
          <strong style={{ fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" }} className="block text-[88px] font-normal leading-none tracking-[0.06em] text-burgundy">16,000+</strong>
          <span className="mt-6 block font-medium text-[#54555b]">Ventilators deployed during</span>
          <span className="mt-3 block font-medium text-[#54555b]">COVID 19 to support India’s hospitals</span>
        </h2>
      </div>
      <Reveal effect="iris" className="mx-auto mt-9 max-w-[1240px] md:mt-11">
        <div className="reveal-photo relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[2/1] lg:aspect-[21/9]">
          <Image
            src="/covid/production-floor.jpg"
            alt="Masked technicians in blue uniforms assembling devices along both sides of the production floor"
            fill
            sizes="(max-width: 767px) 134vw, (max-width: 1336px) 100vw, 1240px"
            className="object-cover object-[0%_50%] md:object-[50%_66%]"
          />
        </div>
        <p className="reveal-card relative mx-4 -mt-10 rounded-2xl bg-burgundy px-6 py-6 text-center text-base leading-7 text-balance text-white md:mx-auto md:-mt-14 md:max-w-[560px] md:px-10 lg:max-w-[740px] lg:text-lg lg:leading-8">
          Through the pandemic, our teams stayed on the production floor so hospitals had ventilators for emergency care when patients needed them most.
        </p>
      </Reveal>
    </section>
  );
}

function ManufacturingFacility() {
  return (
    <section aria-labelledby="facility-title" className="grid overflow-hidden bg-burgundy text-white lg:min-h-[min(82svh,820px)] lg:grid-cols-[2fr_3fr]">
      <Reveal effect="slide" className="flex flex-col justify-center px-6 py-14 max-md:py-10 md:px-12 md:py-16">
        <h2 id="facility-title" className="max-w-[13ch] text-[clamp(2.25rem,4.1vw,4rem)] font-bold leading-[1.08] tracking-[-0.035em]">
          World Class Manufacturing Facility
        </h2>
        <p className="mt-5 max-w-[42ch] text-base leading-7 text-white/85 md:mt-7 md:text-lg md:leading-8">
          From incoming quality checks to assembly, our devices take shape on one bright, open floor.
        </p>
      </Reveal>
      <Reveal effect="lights" className="relative aspect-[4/3] overflow-hidden max-lg:mx-6 max-lg:mb-10 max-lg:rounded-[1.6rem] max-md:mb-8 md:max-lg:mx-12 lg:aspect-auto">
        <Image
          src="/facility/manufacturing-floor.jpg"
          alt="Technicians assembling medical devices on a bright production floor with full-height windows"
          fill
          sizes="(max-width: 1023px) 100vw, 60vw"
          className="object-cover"
        />
      </Reveal>
    </section>
  );
}

function NeonateCare() {
  return (
    <>
      <NeonateCareCompact />
      <NeonateCareWide />
    </>
  );
}

/** Phones and tablets: the photo as a card with the heading over it, then the figures as tiles. */
function NeonateCareCompact() {
  return (
    <section aria-labelledby="neonate-title-compact" className="bg-white px-6 pb-16 pt-14 max-md:pb-6 max-md:pt-8 md:px-12 lg:hidden">
      <Reveal effect="focus" className="relative aspect-[3/4] overflow-hidden rounded-[1.8rem] sm:aspect-[4/3] md:aspect-[16/11]">
        <Image
          src="/neonate/newborn-nicu.jpg"
          alt="Newborn baby asleep in an incubator, receiving ventilator support"
          fill
          sizes="(max-width: 1023px) 100vw, 1px"
          className="object-cover object-[40%_22%]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[50%] sm:h-[72%] bg-[linear-gradient(to_top,rgba(106,43,64,0.96)_0%,rgba(128,52,78,0.82)_42%,rgba(128,52,78,0)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Neonatal care</p>
          <h2 id="neonate-title-compact" className="mt-2 max-w-[13ch] text-[clamp(1.75rem,7.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            Leaders in Neonate Ventilation
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Dedicated neonatal modes">
            {["nCPAP", "nBPAP", "nHFNC"].map((mode) => (
              <li key={mode} className="rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-medium ring-1 ring-white/25 backdrop-blur-sm">{mode}</li>
            ))}
          </ul>
        </div>
      </Reveal>
      <p className="mt-7 max-w-[46ch] text-base leading-7 text-ink md:text-lg md:leading-8">
        Gentle, precise support for the smallest patients, with dedicated nCPAP, nBPAP and nHFNC modes.
      </p>
      <dl className="mt-6 grid grid-cols-3 gap-3 max-[359px]:gap-2 md:gap-4">
        {neonateFacts.map((fact) => {
          const [number, ...unit] = fact.value.split(" ");
          return (
            <div key={fact.label} className="flex flex-col rounded-[1.2rem] bg-paper px-4 py-4 max-[359px]:px-3 md:px-6 md:py-5">
              <dt className="mt-2 text-[12px] leading-[1.35] text-muted md:text-sm">{fact.label}</dt>
              <dd className="order-first flex flex-col text-burgundy">
                <span className="text-[1.7rem] font-bold leading-none tracking-[-0.03em] max-[359px]:text-[1.4rem] md:text-4xl">{number}</span>
                <span className="mt-1 whitespace-nowrap text-sm font-medium md:text-base">{unit.join(" ")}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

/** Desktop: the photo fades into the text on the right. */
function NeonateCareWide() {
  return (
    <section aria-labelledby="neonate-title" className="hidden overflow-hidden bg-white lg:grid lg:min-h-[min(calc(100svh-76px),860px)] lg:grid-cols-[57fr_43fr]">
      <Reveal
        effect="focus"
        className="relative lg:[mask-image:linear-gradient(to_right,black_70%,transparent)]"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/neonate/newborn-nicu.jpg"
            alt="Newborn baby asleep in an incubator, receiving ventilator support"
            fill
            sizes="(max-width: 1023px) 120vw, 70vw"
            className="object-cover object-[46%_45%]"
          />
        </div>
      </Reveal>
      <Reveal effect="rise" className="flex flex-col justify-center lg:py-12 lg:pl-6 lg:pr-12">
        <h2 id="neonate-title" className="max-w-[13ch] text-[clamp(2.25rem,4.1vw,4rem)] font-bold leading-[1.06] tracking-[-0.035em] text-burgundy">
          Leaders in Neonate Ventilation
        </h2>
        <p className="mt-5 max-w-[40ch] text-base leading-7 text-ink md:text-lg md:leading-8">
          Gentle, precise support for the smallest patients, with dedicated nCPAP, nBPAP and nHFNC modes.
        </p>
        <dl className="mt-7 max-w-[460px] divide-y divide-burgundy/15 border-y border-burgundy/15">
          {neonateFacts.map((fact) => (
            <div key={fact.label} className="flex items-baseline justify-between gap-6 py-3">
              <dt className="text-[15px] text-ink">{fact.label}</dt>
              <dd className="whitespace-nowrap text-2xl font-medium tracking-[-0.03em] text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
