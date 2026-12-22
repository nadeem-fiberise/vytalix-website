import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company, posts } from "@/lib/content";
import { pressStories } from "@/lib/press";

export const metadata: Metadata = {
  title: "News and Blog",
  description:
    "Media coverage of AgVa Healthcare, and notes from Vytalix Medical on ICU ventilation, surgical suction, and building medical devices in Noida.",
};

export default function NewsPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-[1100px] items-center gap-12 px-6 py-16 max-md:gap-10 max-md:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-burgundy">News and Blog</p>
            <h1 className="display mt-4 max-w-[14ch]">In the news, and from our team</h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-8">
              How the press has covered our ventilators since 2017, from the COVID-19 build-up to today, and practical notes from our engineers for the people who use and buy them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-sm:text-center">
              <a href="#media" className="rounded-full bg-burgundy px-7 py-3.5 text-[15px] font-medium text-white hover:bg-[#6a2b40] max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3">
                Read the coverage
              </a>
              <a href="#blog" className="rounded-full border border-burgundy/40 px-7 py-3.5 text-[15px] font-medium text-burgundy hover:bg-white max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3">
                Notes from our team
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
              <div className="flex flex-col">
                <dt className="text-sm text-muted">Media stories</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-burgundy">{pressStories.length}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-sm text-muted">Team notes</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-burgundy">{posts.length}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-sm text-muted">Covered since</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-burgundy">2017</dd>
              </div>
            </dl>
          </div>

          <div className="relative pb-16 max-sm:pb-0">
            <div className="relative flex aspect-[10/9] items-end justify-center gap-[9%] max-sm:aspect-[1/1] overflow-hidden rounded-[1.6rem] bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#ffffff_42%,#f3e6eb_100%)] px-[10%] pt-[6%] pb-[27%] max-sm:pb-[24%]">
              <div className="relative h-full w-[34%]">
                <Image src="/news/hero-pro.png" alt="AGVAC PRO ICU ventilator" fill preload sizes="(min-width: 1024px) 240px, 46vw" className="object-contain object-bottom" />
              </div>
              <div className="relative h-[84%] w-[32%]">
                <Image src="/news/hero-suction.png" alt="AGVAC SUCTION pump" fill preload sizes="(min-width: 1024px) 220px, 42vw" className="object-contain object-bottom" />
              </div>
            </div>
            <div className="absolute -bottom-2 left-6 right-6 rounded-[1.4rem] bg-white p-5 shadow-[0_18px_40px_-18px_rgba(128,52,78,0.35)] max-sm:relative max-sm:inset-auto max-sm:mx-3 max-sm:-mt-10 max-sm:p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">As covered by</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {pressStories.map((story) => (
                  <li key={story.url} className="rounded-full bg-paper px-3 py-1 text-[13px] font-medium">{story.outlet}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-6 pb-20 pt-16 max-md:pb-12 max-md:pt-12 lg:px-8">
        <section id="media" aria-labelledby="media-title" className="scroll-mt-24">
          <h2 id="media-title" className="text-3xl font-bold tracking-[-0.02em] text-burgundy md:text-4xl">In the media</h2>
          <p className="mt-3 max-w-2xl text-base leading-7">
            What the press has written about {company.alsoKnown}, the name our ventilators became known by.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pressStories.map((story, index) => {
              const lead = index === 0;
              return (
                <li key={story.url} className={lead ? "lg:col-span-2" : undefined}>
                  <a
                    href={story.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(128,52,78,0.35)]"
                  >
                    <div className={`relative aspect-[16/10] overflow-hidden bg-white ${lead ? "lg:aspect-auto lg:min-h-64 lg:flex-1" : ""}`}>
                      <Image
                        src={story.image.src}
                        alt={story.image.alt}
                        fill
                        sizes={lead ? "(min-width: 1024px) 700px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"}
                        className={`transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none ${story.image.fit === "contain" ? "object-contain p-4" : "object-cover"}`}
                      />
                    </div>
                    <div className={`flex flex-col border-t border-line p-6 ${lead ? "flex-1 lg:flex-none" : "flex-1"}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <p className="font-semibold text-burgundy">{story.outlet}</p>
                        <p className="text-sm text-muted">{story.date}</p>
                      </div>
                      <h3 className={`mt-3 text-lg font-semibold leading-snug tracking-tight ${lead ? "lg:text-2xl" : ""}`}>{story.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{story.summary}</p>
                      <p className="mt-auto pt-5 text-sm font-medium text-burgundy underline-offset-4 group-hover:underline">
                        Read the article <span aria-hidden>↗</span>
                        <span className="sr-only"> on {story.outlet} (opens in a new tab)</span>
                      </p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-6">
            These stories cover our earlier portable ventilators. Figures, prices and plans are as each outlet reported them at the time. Pictures are AgVa and Vytalix product and facility images, and some show current products.
          </p>
        </section>

        <section id="blog" aria-labelledby="blog-title" className="mt-16 scroll-mt-24">
          <h2 id="blog-title" className="text-3xl font-bold tracking-[-0.02em] text-burgundy md:text-4xl">From our team</h2>
          <p className="mt-3 max-w-2xl text-base leading-7">
            Notes for clinicians, biomedical engineers, and purchase teams on what the devices are for, and what a hospital should ask before it buys. This is not a clinical protocol.
          </p>
          <div className="mt-8 grid gap-5">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/news/${post.slug}`}
                className="grid gap-3 rounded-[1.6rem] bg-white p-6 hover:outline hover:outline-burgundy/30 md:grid-cols-[160px_1fr]"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-burgundy">{post.category}</p>
                  <p className="mt-2 text-sm text-muted">{post.date}</p>
                  <p className="text-sm text-muted">{post.read} read</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{post.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
