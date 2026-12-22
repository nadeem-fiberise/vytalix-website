import Image from "next/image";
import type { ReactNode } from "react";
import { DemoLink } from "@/components/DemoDialog";
import AutoSwipe from "@/components/AutoSwipe";
import Reveal from "@/components/Reveal";
import type { DemoDevice } from "@/lib/demo";

/** Building blocks shared by the product pages, so fonts, colours and spacing stay the same. */

export const heading = "text-[clamp(1.9rem,3.6vw,3.25rem)] font-bold leading-tight tracking-[-0.02em]";
export const cell = "border-b border-line px-4 py-3 align-top max-md:px-2";

/** On phones a grid becomes one row to swipe sideways, with the next card peeking in. */
export const swipeRow = "swipe-row max-sm:-mx-6 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-6 max-sm:gap-4 max-sm:overflow-x-auto max-sm:px-6";
export const swipeItem = "max-sm:w-[80%] max-sm:shrink-0 max-sm:snap-start";

/** Avenir has no "₂" character, so it is set as a small Avenir 2 instead of falling back to another font. */
export function chem(text: string) {
  return text.split("₂").flatMap((part, index) => (index ? [<sub key={index} className="text-[0.65em] leading-none">2</sub>, part] : [part]));
}

export type Callout = { at: number; label: string };
export type Feature = { title: string; body: string; image: string; alt: string };
export type Row = { label: string; value: string };

export function ProductHero({ kicker, name, tagline, intro, device, children }: { kicker: string; name: string; tagline: string; intro: string; device: DemoDevice; children: ReactNode }) {
  return (
    <header className="bg-paper">
      <div className="mx-auto grid max-w-[1240px] items-center gap-6 px-6 pt-12 max-md:pt-10 md:grid-cols-[1.1fr_0.9fr] md:pt-0 lg:px-8">
        <div className="md:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-burgundy">{kicker}</p>
          <h1 className="mt-4 text-[clamp(3rem,7.4vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.045em] text-burgundy">{name}</h1>
          <p className="mt-5 text-lg font-medium uppercase tracking-[0.12em] md:text-xl">{tagline}</p>
          <p className="mt-5 max-w-[46ch] text-lg leading-8">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3 max-sm:text-center">
            <DemoLink device={device} className="rounded-full bg-burgundy px-7 py-3.5 text-[15px] font-medium text-white hover:bg-[#6a2b40] max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3">
              Book a Demo
            </DemoLink>
            <a href="#specifications" className="rounded-full border border-burgundy/40 px-7 py-3.5 text-[15px] font-medium text-burgundy hover:bg-white max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3">
              View specifications
            </a>
          </div>
        </div>
        <div className="relative h-[430px] max-md:h-[400px] md:h-[min(620px,calc(100svh-110px))] md:min-h-[460px]">{children}</div>
      </div>
    </header>
  );
}

export function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="bg-burgundy text-white">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-7 px-6 py-8 md:grid-cols-4 lg:px-8">
        {items.map((figure) => (
          <div key={figure.value} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm leading-5 text-white/80">{figure.label}</dt>
            <dd className="text-2xl font-bold tracking-[-0.02em] lg:text-3xl">{figure.value}</dd>
          </div>
        ))}
      </div>
    </dl>
  );
}

export function Callouts({ side, items }: { side: "left" | "right"; items: Callout[] }) {
  const left = side === "left";
  return (
    <ul className="relative mt-5 hidden h-[590px] md:block">
      {items.map((item) => (
        <li
          key={item.label}
          style={{ top: `${item.at}%` }}
          className={`absolute inset-x-0 flex -translate-y-1/2 items-center gap-4 text-[15px] lg:text-base ${left ? "" : "flex-row-reverse text-right"}`}
        >
          <span className="max-w-[60%]">{chem(item.label)}</span>
          <span aria-hidden className="h-px flex-1 bg-burgundy/35" />
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-burgundy" />
        </li>
      ))}
    </ul>
  );
}

/** The same labels as a list, for phones where they do not fit beside the device. */
export function CalloutList({ items }: { items: Callout[] }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3 text-[15px] md:hidden">
      {items.map((item) => (
        <li key={item.label} className="border-t border-line pt-3">{chem(item.label)}</li>
      ))}
    </ul>
  );
}

export function Features({ dir, items }: { dir: string; items: Feature[] }) {
  return (
    <div className="mx-auto max-w-[1240px] space-y-14 px-6 py-16 max-md:space-y-12 max-md:py-14 lg:space-y-16 lg:px-8 lg:py-20">
      {items.map((feature, index) => (
        <section key={feature.title}>
          <Reveal effect="rise" className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-line ${index % 2 ? "md:order-2" : ""}`}>
              <Image src={`${dir}/${feature.image}`} alt={feature.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 className="text-balance text-[clamp(1.7rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-burgundy">{chem(feature.title)}</h2>
              <p className="mt-4 max-w-[52ch] text-[17px] leading-8">{chem(feature.body)}</p>
            </div>
          </Reveal>
        </section>
      ))}
    </div>
  );
}

export function Details({ title, dir, items }: { title: string; dir: string; items: Feature[] }) {
  return (
    <section aria-labelledby="details-title" className="bg-paper">
      <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-8 lg:py-20">
        <h2 id="details-title" className={`${heading} text-burgundy`}>{title}</h2>
        <AutoSwipe label={title} className={`mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${swipeRow}`}>
          {items.map((item) => (
            <li key={item.title} className={`overflow-hidden rounded-[1.6rem] bg-white ${swipeItem}`}>
              <div className="relative aspect-[4/3] border-b border-line">
                <Image src={`${dir}/${item.image}`} alt={item.alt} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold leading-snug tracking-tight">{chem(item.title)}</h3>
                <p className="mt-2 text-[15px] leading-7 text-muted">{chem(item.body)}</p>
              </div>
            </li>
          ))}
        </AutoSwipe>
      </div>
    </section>
  );
}

export function SpecTable({ caption, rows }: { caption: string; rows: Row[] }) {
  return (
    <table className="w-full border-collapse text-left text-[15px] leading-6">
      <caption className="pb-3 text-left text-lg font-semibold">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th scope="row" className={`${cell} w-[38%] pl-0 font-semibold`}>{chem(row.label)}</th>
            <td className={cell}>{chem(row.value)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function DemoStrip({ title, device }: { title: string; device: DemoDevice }) {
  return (
    <section aria-labelledby="demo-title" className="border-t border-line">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-6 py-12 lg:px-8">
        <div>
          <h2 id="demo-title" className="text-3xl font-bold tracking-[-0.02em] text-burgundy">{title}</h2>
          <p className="mt-2 text-lg">Schedule a demo before you purchase.</p>
        </div>
        <DemoLink device={device} className="rounded-full bg-burgundy px-7 py-3.5 text-[15px] font-medium text-white hover:bg-[#6a2b40] max-sm:w-full max-sm:text-center">
          Book a Demo
        </DemoLink>
      </div>
    </section>
  );
}
