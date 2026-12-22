import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoLink } from "@/components/DemoDialog";
import Reveal from "@/components/Reveal";
import { company, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vytalix Medical is D&D Healthcare, also known as AgVa Healthcare: founded by Dr Deepak Agarwal and Prof. Diwakar Vaish to make quality critical-care equipment affordable, with half an acre of R&D and production in Noida.",
};

const heading = "text-[clamp(1.9rem,3.6vw,3.25rem)] font-bold leading-tight tracking-[-0.02em]";
const kicker = "text-sm font-semibold uppercase tracking-[0.18em] text-burgundy";

/** Figures as published on vytalix.in (About page and its journey chart). */
const figures = [
  { value: "2016", label: "The idea for an affordable, made-in-India ventilator" },
  { value: "2018", label: "Company incorporated and first ventilator launched" },
  { value: "10,000+", label: "Ventilators delivered to India during COVID-19" },
  { value: "½ acre", label: "Research, development and production in Noida" },
];

const founders = [
  {
    name: "Prof. Diwakar Vaish",
    image: "/about/diwakar-vaish.jpg",
    alt: "Prof. Diwakar Vaish at his desk beside the humanoid robot Manav",
    position: "object-[30%_center]",
    body: [
      "One of India’s leading robotics scientists, Prof. Vaish has filed more than 20 patents.",
      "He invented Manav, India’s first completely made-in-India humanoid robot, and a brain-controlled wheelchair, described as the world’s first. He is also the inventor of a proprietary brain-cloning technology based on EEG.",
    ],
    facts: [
      { value: "20+", label: "Patents filed" },
      { value: "Manav", label: "India’s first made-in-India humanoid robot" },
      { value: "EEG", label: "Brain-controlled wheelchair and brain-cloning technology" },
    ],
  },
  {
    name: "Dr Deepak Agarwal",
    image: "/about/deepak-agarwal.jpg",
    alt: "Portrait of Dr Deepak Agarwal",
    position: "object-center",
    body: [
      "A pioneer and an internationally known name in neurosurgery, Dr Agarwal is a practising neurosurgeon at AIIMS New Delhi, India’s premier medical institute.",
      "He brings the view from the bedside: what a critical-care device has to do for the patient, and for the team caring for them.",
    ],
    facts: [
      { value: "AIIMS", label: "Practising neurosurgeon, New Delhi" },
      { value: "Neurosurgery", label: "A pioneer and internationally known name" },
    ],
  },
];

const journey = [
  { year: "2016", text: "The idea of an indigenous, cost-effective ventilator takes shape." },
  { year: "2017", text: "The first prototype is tested successfully." },
  { year: "2018", text: "AgVa is formally incorporated, and launches its first product, the AgVa Advanced ventilator." },
  { year: "2019", text: "A net profit in the first year of operation." },
  { year: "2020", text: "More than 10,000 ventilators delivered to India during COVID-19." },
  { year: "2021", text: "India’s largest ventilator manufacturer by number of units." },
  { year: "2022", text: "Diversifies into other products for the ICU and operating theatre." },
  { year: "2023", text: "Launches its flagship ventilator, the AgVa Pro, along with other new products." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Opening */}
      <header className="bg-paper">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-6 py-16 max-md:gap-10 max-md:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div>
            <p className={kicker}>About Us</p>
            <h1 className="display mt-4 max-w-[13ch]">Quality healthcare, made affordable</h1>
            <p className="mt-6 max-w-[48ch] text-lg leading-8 text-muted">
              {company.name} is the public name of {company.legal}, also known as {company.alsoKnown}. It began with two inventors, a neurosurgeon and a robotics scientist, and one idea: quality healthcare should be affordable to all. Since {company.founded} we have stayed true to it, bringing advanced critical-care technology to hospitals at prices they can manage.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-sm:text-center">
              <a href="#founders" className="rounded-full bg-burgundy px-7 py-3.5 text-[15px] font-medium text-white hover:bg-[#6a2b40] max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3">
                Meet the founders
              </a>
              <a href="#journey" className="rounded-full border border-burgundy/40 px-7 py-3.5 text-[15px] font-medium text-burgundy hover:bg-white max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3">
                Our journey
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] max-lg:aspect-[4/3] max-sm:aspect-[4/5]">
              <Image src="/about/headquarters.jpg" alt="Glass-fronted AgVa headquarters building in Noida with a landscaped entrance path" fill preload sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
            </div>
            <div className="absolute -left-6 bottom-8 max-w-[260px] rounded-[1.4rem] bg-white p-5 shadow-[0_18px_40px_-18px_rgba(128,52,78,0.4)] max-lg:left-4 max-sm:bottom-4 max-sm:max-w-[230px] max-sm:p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">Noida headquarters</p>
              <p className="mt-2 text-[15px] font-medium leading-6">Half an acre of state-of-the-art research, development and production.</p>
            </div>
          </div>
        </div>
      </header>

      {/* Figures */}
      <section aria-label="Key figures" className="border-y border-line bg-white">
        <dl className="mx-auto grid max-w-[1180px] grid-cols-4 px-6 max-lg:grid-cols-2 lg:px-8">
          {figures.map((figure) => (
            <div key={figure.value} className="flex flex-col border-line px-6 py-10 max-lg:py-8 max-sm:px-3 max-sm:py-7 lg:border-l lg:first:border-l-0 lg:first:pl-0 max-lg:[&:nth-child(n+3)]:border-t max-lg:[&:nth-child(even)]:border-l">
              <dt className="mt-2 text-[15px] leading-6 text-muted max-sm:text-sm">{figure.label}</dt>
              <dd className="order-first text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-none tracking-tight text-burgundy">{figure.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Founders */}
      <section id="founders" aria-labelledby="founders-title" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-[1180px] px-6 py-20 max-md:py-14 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className={kicker}>Visionaries</p>
              <h2 id="founders-title" className={`${heading} mt-4`}>The founders</h2>
            </div>
            <p className="max-w-[52ch] text-[17px] leading-8 text-muted lg:justify-self-end">
              A robotics scientist and a neurosurgeon: engineering and medicine at one table. Their names became ours, Ag from Agarwal and Va from Vaish.
            </p>
          </div>

          <div className="mt-12 grid gap-8 max-md:mt-10">
            {founders.map((founder, index) => {
              const flip = index % 2 === 1;
              return (
                <Reveal key={founder.name} effect="rise">
                  <article className={`grid overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_60px_-34px_rgba(128,52,78,0.35)] ${flip ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"}`}>
                    <div className={`relative aspect-[4/3] max-sm:aspect-[1/1] lg:aspect-auto lg:min-h-[460px] ${flip ? "lg:order-last" : ""}`}>
                      <Image src={founder.image} alt={founder.alt} fill sizes="(min-width: 1024px) 470px, 100vw" className={`object-cover ${founder.position}`} />
                    </div>
                    <div className="flex flex-col justify-center p-12 max-lg:p-10 max-sm:p-6">
                      <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.02em] text-burgundy">{founder.name}</h3>
                      <div className="mt-5 space-y-4 text-[17px] leading-8 text-muted max-sm:text-base max-sm:leading-7">
                        {founder.body.map((paragraph) => (
                          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                        ))}
                      </div>
                      <dl className={`mt-8 grid gap-x-6 gap-y-5 border-t border-line pt-6 max-sm:grid-cols-1 ${founder.facts.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                        {founder.facts.map((fact) => (
                          <div key={fact.value} className="flex flex-col">
                            <dt className="mt-1 text-sm leading-6 text-muted">{fact.label}</dt>
                            <dd className="order-first text-2xl font-bold tracking-tight">{fact.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section id="journey" aria-labelledby="journey-title" className="scroll-mt-20">
        <div className="mx-auto max-w-[1180px] px-6 py-20 max-md:py-14 lg:px-8">
          <div className="text-center max-md:text-left">
            <p className={kicker}>Journey</p>
            <h2 id="journey-title" className={`${heading} mt-4`}>From an idea to India’s ventilator maker</h2>
          </div>
          <ol className="relative mx-auto mt-14 max-w-[960px] before:absolute before:inset-y-2 before:left-1/2 before:w-[3px] before:-translate-x-1/2 before:rounded-full before:bg-burgundy/80 max-md:mt-10 max-md:before:left-[7px] max-md:before:translate-x-0">
            {journey.map((step, index) => {
              const left = index % 2 === 1;
              return (
                <li key={`${step.year}-${index}`} className="relative grid grid-cols-2 gap-x-16 pb-10 last:pb-0 max-md:grid-cols-1 max-md:pb-8 max-md:pl-10">
                  <span aria-hidden className="absolute left-1/2 top-[0.95rem] h-4 w-4 -translate-x-1/2 rounded-full border-[3px] border-white bg-burgundy shadow-[0_0_0_2px_rgba(128,52,78,0.35)] max-md:left-0 max-md:translate-x-0" />
                  <Reveal effect="rise" className={left ? "text-right max-md:text-left" : "col-start-2 max-md:col-start-1"}>
                    <p className="text-[clamp(2rem,3.6vw,3rem)] font-light leading-none tracking-tight text-burgundy">{step.year}</p>
                    <p className={`mt-2 max-w-[34ch] text-[16px] leading-7 text-muted ${left ? "ml-auto max-md:ml-0" : ""}`}>{step.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Vision and mission */}
      <section aria-labelledby="vision-title" className="bg-burgundy text-white">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-20 max-md:gap-10 max-md:py-14 md:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">Vision</p>
            <h2 id="vision-title" className="mt-4 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">
              Premium healthcare is not a luxury. It is a necessity every person deserves.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-8 text-white/75">
              Making it accessible to all is our responsibility. Top-tier medical equipment should be an affordable reality, not the privilege of the best-funded units.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">Mission</p>
            <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
              {[
                "Make premium critical-care equipment reachable for more hospitals.",
                "Change, in practice, how those hospitals ventilate, suction and prevent clots.",
                "Keep designing and building in Noida, close to the wards our devices are for.",
              ].map((item, index) => (
                <li key={item} className="flex gap-5 py-5 text-[17px] leading-7 text-white/85">
                  <span className="text-sm font-semibold text-white/50">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Headquarters */}
      <section aria-labelledby="hq-title" className="mx-auto grid max-w-[1180px] items-center gap-12 px-6 py-20 max-md:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <Reveal effect="slide" className="relative aspect-[16/10] overflow-hidden rounded-[1.8rem]">
          <Image src="/covid/production-floor.jpg" alt="Long production floor with staff at assembly stations on both sides" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
        </Reveal>
        <div>
          <p className={kicker}>Headquarters</p>
          <h2 id="hq-title" className={`${heading} mt-4`}>Where innovation meets production</h2>
          <p className="mt-6 text-[17px] leading-8 text-muted">
            Our Noida headquarters spreads across half an acre. Research and development, production and the service team share the site, so the people who design a device work alongside the people who build it and support it in hospitals.
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.4rem] bg-paper p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Manufacturing licence</dt>
              <dd className="mt-1.5 font-semibold">{company.licence}</dd>
              <dd className="text-sm text-muted">ICU ventilator</dd>
            </div>
            <div className="rounded-[1.4rem] bg-paper p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">GSTIN</dt>
              <dd className="mt-1.5 font-semibold">{company.gst}</dd>
              <dd className="text-sm text-muted">{company.address[0]}, Noida</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="border-t border-line bg-paper">
        <div className="mx-auto max-w-[1180px] px-6 py-20 max-md:py-14 lg:px-8">
          <p className={kicker}>Values</p>
          <h2 id="values-title" className={`${heading} mt-4`}>What we hold onto</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <article key={value.title} className="rounded-[1.6rem] bg-white p-7">
                <p className="text-sm font-semibold text-burgundy">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug">{value.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{value.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[1.8rem] bg-white p-10 max-sm:p-6 md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-burgundy">See our devices at your hospital</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">Book a demo, or join the team building them in Noida.</p>
            </div>
            <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col max-sm:text-center">
              <DemoLink className="rounded-full bg-burgundy px-7 py-3.5 text-[15px] font-medium text-white hover:bg-[#6a2b40] max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-4">Book a Demo</DemoLink>
              <Link href="/careers" className="rounded-full border border-burgundy/40 px-7 py-3.5 text-[15px] font-medium text-burgundy hover:bg-paper max-sm:flex-1 max-sm:px-4">Careers</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
