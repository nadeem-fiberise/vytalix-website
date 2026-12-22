import Image from "next/image";
import Reveal from "@/components/Reveal";

const products = [
  {
    name: "Photon 4K",
    detail: "4K endoscopy camera and light source",
    src: "/future/photon-4k-black.jpg",
    alt: "Photon 4K console with a black control panel",
    // The device sits higher in this photo, so lower it to line up with its neighbour.
    position: "translate-y-[8%]",
  },
  {
    name: "Ultra Blade",
    detail: "Surgical handpiece console",
    src: "/future/ultra-blade.jpg",
    alt: "Ultra Blade console with a touch display and handpiece port",
    position: "",
  },
];

export default function FutureProducts() {
  return (
    <section aria-labelledby="future-title" className="overflow-hidden bg-white px-6 py-16 max-md:py-8 md:px-12 lg:py-12">
      <Reveal effect="rise" className="text-center">
        <h2 id="future-title" className="text-[clamp(1.9rem,3.6vw,3.25rem)] font-bold leading-tight tracking-[-0.02em] text-burgundy">
          Future Products
        </h2>
        <p className="mx-auto mt-2 text-balance text-[clamp(1.6rem,3.1vw,2.9rem)] font-light leading-[1.15] tracking-[-0.04em] text-ink">
          Indigenous Step Towards Pioneering Endoscopy
        </p>
      </Reveal>

      <Reveal effect="converge" className="mx-auto mt-4 grid max-w-[1320px] gap-6 md:grid-cols-2 md:gap-4">
        {products.map((product) => (
          <article key={product.name}>
            <div className="soft-edges relative aspect-[2/1]">
              <Image
                src={product.src}
                alt={product.alt}
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className={`scale-[1.16] object-cover ${product.position}`}
              />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-ink md:text-3xl">{product.name}</h3>
              <p className="mt-1 text-[15px] text-muted">{product.detail}</p>
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
