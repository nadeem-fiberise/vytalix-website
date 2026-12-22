import type { CSSProperties, ReactNode } from "react";
import Reveal from "@/components/Reveal";

const founders = [
  {
    name: "Dr Deepak Agarwal",
    role: "Neurosurgeon, AIIMS New Delhi",
    icon: (
      <>
        <path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
        <path d="M8 15a6 6 0 0 0 12 0v-3" />
        <circle cx="20" cy="10" r="2" />
      </>
    ),
  },
  {
    name: "Prof. Diwakar Vaish",
    role: "Robotics scientist, 20+ patents filed",
    icon: (
      <>
        <path d="M12 8V4H8M2 14h2M20 14h2M15 13v2M9 13v2" />
        <rect x="4" y="8" width="16" height="12" rx="2" />
      </>
    ),
  },
];

const journey: { year: string; text: string; highlight?: boolean }[] = [
  { year: "2016", text: "Concept of an indigenous, cost-effective ventilator" },
  { year: "2017", text: "First prototype successfully tested" },
  { year: "2018", text: "Company incorporated and first product launched" },
  { year: "2019", text: "Net profit in the first year of operation" },
  { year: "2020", text: "16,000 ventilators delivered during COVID-19", highlight: true },
  { year: "2021", text: "India’s largest ventilator manufacturer by numbers", highlight: true },
  { year: "2022", text: "Diversified into ICU and OT products" },
  { year: "2026", text: "A decade in ventilation" },
];

export default function DecadeSection() {
  return (
    <section aria-labelledby="decade-title" className="overflow-hidden bg-[#fbf6f8] px-6 py-16 max-md:py-10 md:px-12 lg:py-14">
      <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:min-h-[min(calc(100svh-188px),720px)] lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal effect="rise">
          <p className="text-lg font-bold tracking-[-0.01em] text-burgundy md:text-xl">Market Leadership</p>
          <h2 id="decade-title" className="mt-3 max-w-[10ch] text-[clamp(2.6rem,5.2vw,5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-ink">
            A <span className="text-burgundy">Decade</span> in Ventilation
          </h2>
          <p className="mt-5 max-w-[44ch] text-base leading-7 text-ink md:text-lg md:leading-8">
            Founded by a neurosurgeon and a robotics scientist, who bring clinical insight and engineering depth to every device we build.
          </p>
          <ul className="mt-7 grid max-w-[560px] gap-4 sm:grid-cols-2">
            {founders.map((founder) => (
              <li key={founder.name} className="flex items-start gap-3">
                <Icon>{founder.icon}</Icon>
                <div>
                  <p className="font-semibold leading-snug text-ink">{founder.name}</p>
                  <p className="mt-0.5 text-sm leading-5 text-muted">{founder.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal effect="journey" className="relative">
          <div aria-hidden className="journey-rings pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 lg:w-[118%]">
            <span className="absolute inset-[14%] hidden rounded-full bg-burgundy/[0.07] lg:block" />
            <span className="absolute inset-[5%] hidden rounded-full border border-burgundy/20 lg:block" />
            <span className="absolute inset-[-7%] hidden rounded-full border border-burgundy/10 lg:block" />
          </div>
          <div className="journey-card relative mx-auto max-w-[540px] rounded-3xl bg-white px-5 py-6 shadow-[0_24px_60px_rgba(128,52,78,0.14)] md:px-8 md:py-7">
            <h3 className="text-lg font-bold tracking-[-0.01em] text-burgundy">Our Journey</h3>
            <ol className="relative mt-3">
              <span aria-hidden className="absolute bottom-[1.35rem] left-[0.8125rem] top-[1.35rem] w-0.5 rounded-full bg-burgundy/15" />
              <span aria-hidden className="journey-line absolute bottom-[1.35rem] left-[0.8125rem] top-[1.35rem] w-0.5 rounded-full bg-burgundy" />
              {journey.map((step, index) => (
                <li
                  key={step.year}
                  style={{ "--step": index } as CSSProperties}
                  className={`journey-step relative flex items-baseline gap-3 rounded-xl py-2 pl-9 pr-3 md:gap-5 ${step.highlight ? "font-medium text-ink" : "text-ink"}`}
                >
                  {step.highlight && <span aria-hidden className="journey-glow absolute inset-y-0.5 left-7 right-0 rounded-xl bg-burgundy/[0.07]" />}
                  <span
                    aria-hidden
                    className={`journey-dot absolute left-[0.4375rem] top-[0.95rem] h-3.5 w-3.5 rounded-full border-2 border-burgundy ${step.highlight ? "is-highlight bg-burgundy" : "bg-white"}`}
                  />
                  <span className="relative w-12 shrink-0 pl-1 text-lg font-bold tabular-nums tracking-[-0.02em] text-burgundy">{step.year}</span>
                  <span className="relative text-balance text-[15px] leading-6">{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-burgundy text-white">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </span>
  );
}
