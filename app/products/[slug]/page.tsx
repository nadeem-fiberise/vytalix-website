import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AvacProPage from "@/components/AvacProPage";
import { DemoLink } from "@/components/DemoDialog";
import SuctionPage from "@/components/SuctionPage";
import ProductArt from "@/components/ProductArt";
import { getProduct, products } from "@/lib/content";
import { demoDeviceFor } from "@/lib/demo";

export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const others = products.filter((item) => item.slug !== product.slug);

  if (product.slug === "avac-pro") {
    return <AvacProPage />;
  }
  if (product.slug === "agvac-suction") {
    return <SuctionPage />;
  }

  return (
    <article>
      <div className="relative bg-white">
        <ProductArt slug={product.slug} priority className="h-[520px] max-md:h-[400px] bg-white md:h-[680px]" />
        <div className="absolute bottom-8 left-6 rounded-2xl bg-white px-5 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.08)] md:left-16">
          <p className="text-3xl font-semibold tracking-[-0.03em]">{product.name}</p>
          <p className="text-sm text-muted">{product.category}</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1100px] px-6 py-16 max-md:py-10 lg:px-8">
        <Link href="/products" className="text-sm text-burgundy max-md:inline-flex max-md:min-h-11 max-md:items-center">All products</Link>
        <h1 className="display mt-4 max-w-[16ch]">{product.headline}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink">{product.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {demoDeviceFor(product.slug) ? (
            <DemoLink device={demoDeviceFor(product.slug)} className="rounded-full bg-[#f4f4f4] px-6 py-3.5 text-[15px]">
              Request Clinical Demo →
            </DemoLink>
          ) : (
            <Link href="/contact" className="rounded-full bg-[#f4f4f4] px-6 py-3.5 text-[15px]">
              {product.status ? "Ask for a briefing →" : "Enquire about this product →"}
            </Link>
          )}
          <Link href="/contact" className="rounded-full bg-[#f4f4f4] px-6 py-3.5 text-[15px]">
            Talk to our team
          </Link>
        </div>
      </div>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 max-md:px-6 max-md:py-10 md:grid-cols-2">
          {product.features.map((feature) => (
            <article key={feature.title} className="border-t border-line pt-5">
              <h2 className="text-2xl font-semibold tracking-tight">{feature.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 max-md:px-6 max-md:py-10">
        <h2 className="text-3xl font-semibold tracking-tight">Specifications</h2>
        <dl className="mt-6 divide-y divide-line rounded-[1.5rem] bg-white">
          {product.specs.map((spec) => (
            <div key={spec.label} className="grid gap-1 px-5 max-md:px-0 py-4 md:grid-cols-[240px_1fr] md:gap-6">
              <dt className="text-sm font-semibold">{spec.label}</dt>
              <dd className="text-sm leading-6 text-muted">{spec.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs leading-5 text-muted">
          Figures follow Vytalix and AgVa product literature. Confirm the revision on the device labelling before a purchase or clinical protocol.
        </p>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 max-md:px-6 max-md:py-10">
          <h2 className="text-2xl font-semibold">Other devices</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {others.map((item) => (
              <Link key={item.slug} href={`/products/${item.slug}`} className="rounded-2xl bg-white p-5 max-md:border max-md:border-line">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-burgundy">{item.category}</p>
                <p className="mt-1 text-xl font-semibold">{item.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
