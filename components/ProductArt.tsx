import Image from "next/image";

const images: Record<string, { src: string; alt: string }> = {
  "avac-pro": {
    src: "/products/avac-pro-angle.png",
    alt: "AGVAC PRO ICU ventilator",
  },
  "agvac-suction": {
    src: "/products/agvac-suction-angle.png",
    alt: "AGVAC surgical suction system",
  },
  "agvac-intelli": {
    src: "/products/agvac-intelli.jpg",
    alt: "AGVAC Intelli compact ICU ventilator",
  },
  "divo-100": {
    src: "/products/divo-100.jpg",
    alt: "DIVO 100 sequential compression pump",
  },
};

type ProductArtProps = {
  slug: string;
  className?: string;
  priority?: boolean;
};

export default function ProductArt({ slug, className = "", priority = false }: ProductArtProps) {
  const image = images[slug] ?? images["avac-pro"];

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 560px"
        className="object-contain p-3"
      />
    </div>
  );
}
