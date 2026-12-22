import type { Metadata } from "next";
import Link from "next/link";
import { DemoLink } from "@/components/DemoDialog";
import ProductArt from "@/components/ProductArt";
import { products } from "@/lib/content";
import { demoDeviceFor } from "@/lib/demo";

export const metadata: Metadata = {
  title: "Products",
  description:
    "AGVAC PRO ICU ventilator, AGVAC surgical suction, AGVAC Intelli, and DIVO 100 sequential compression from Vytalix Medical.",
};

export default function ProductsPage() {
  return (
    <div className="bg-[#f6eef1]">
      <div className="mx-auto max-w-[1100px] px-6 py-20 max-md:py-12 lg:px-8">
      <p className="text-sm font-medium text-burgundy">Products</p>
      <h1 className="display mt-3 max-w-[16ch]">
        Devices for the ICU, the theatre, and the bedside
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        Vytalix Medical builds a short range and documents it plainly. AGVAC PRO and AGVAC are available to evaluate. AGVAC Intelli is still in development.
      </p>
      <div className="mt-12 grid gap-6">
        {products.map((product) => (
          <article key={product.slug} className="grid overflow-hidden rounded-[1.8rem] bg-white md:grid-cols-[280px_1fr]">
            <ProductArt slug={product.slug} className="min-h-64" />
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">{product.category}</p>
                {product.status && (
                  <span className="rounded-full bg-rose px-2.5 py-1 text-xs font-semibold text-burgundy">{product.status}</span>
                )}
              </div>
              <h2 className="mt-2 text-4xl font-semibold tracking-tight">{product.name}</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{product.summary}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {product.highlights.map((item) => (
                  <li key={item} className="text-sm text-ink">{item}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/products/${product.slug}`} className="rounded-full bg-burgundy px-4 py-2.5 text-sm font-semibold max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:px-5 text-white">
                  View details
                </Link>
                {demoDeviceFor(product.slug) ? (
                  <DemoLink device={demoDeviceFor(product.slug)} className="rounded-full border border-black/15 px-4 py-2.5 text-sm font-semibold max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:px-5">
                    Book a demo
                  </DemoLink>
                ) : (
                  <Link href="/contact" className="rounded-full border border-black/15 px-4 py-2.5 text-sm font-semibold max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:px-5">
                    {product.status ? "Ask for a briefing" : "Enquire"}
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      </div>
    </div>
  );
}
