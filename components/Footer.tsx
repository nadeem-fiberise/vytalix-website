"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DemoLink } from "@/components/DemoDialog";
import type { ReactNode } from "react";
import { company, products } from "@/lib/content";
import { openCookieSettings } from "@/lib/consent";

const pages = [
  { href: "/about", label: "About Us" },
  { href: "/careers", label: "Careers" },
  { href: "/news", label: "News and Blog" },
  { href: "/contact", label: "Contact Us" },
];

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.join(", "))}`;

// The `after` box makes the links easier to tap on phones without moving anything.
const linkStyle = "max-lg:relative max-lg:inline-block max-lg:after:absolute max-lg:after:-inset-x-2 max-lg:after:-inset-y-3 underline-offset-4 hover:underline";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/ventilator") return null;

  return (
    <footer className="bg-burgundy text-white">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-11 py-14 lg:grid-cols-[1.5fr_1.1fr_0.8fr_1.2fr] lg:gap-x-12 lg:py-16">
          <div className="col-span-2 sm:col-span-1">
            <p className="text-[1.7rem] font-medium leading-none tracking-[-0.03em]">
              Vytalix <span className="text-white/75">Medical</span>
            </p>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-7 text-white/85">
              {company.tagline}, designed in Noida. Vytalix Medical is the public name of {company.legal}, also known as {company.alsoKnown}.
            </p>
            <DemoLink
              className="mt-7 inline-flex h-11 items-center rounded-full bg-white px-6 text-[15px] font-medium text-burgundy transition hover:bg-rose"
            >
              Book Demo
            </DemoLink>
          </div>

          <Column title="Products">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} className={linkStyle}>{product.name}</Link>
                <span className="block text-[13px] leading-5 text-white/75">
                  {product.category}
                  {product.status ? ` · ${product.status}` : ""}
                </span>
              </li>
            ))}
          </Column>

          <Column title="Company">
            {pages.map((page) => (
              <li key={page.href}><Link href={page.href} className={linkStyle}>{page.label}</Link></li>
            ))}
          </Column>

          <Column title="Contact" className="col-span-2 sm:col-span-1">
            <Detail label="Phone"><a href={`tel:${company.phoneTel}`} className={linkStyle}>{company.phoneDisplay}</a></Detail>
            <Detail label="General enquiries"><a href={`mailto:${company.email}`} className={`break-words ${linkStyle}`}>{company.email}</a></Detail>
            <Detail label="Service and support"><a href={`mailto:${company.supportEmail}`} className={`break-words ${linkStyle}`}>{company.supportEmail}</a></Detail>
            <Detail label="Office">
              <a href={mapUrl} target="_blank" rel="noreferrer" className={linkStyle}>
                {company.address[0]}, <br />
                {company.address[1]}, {company.address[2]}
              </a>
            </Detail>
          </Column>
        </div>

        <section aria-labelledby="footer-compliance" className="grid gap-x-12 gap-y-6 border-t border-white/20 py-8 lg:grid-cols-[1.5fr_1.1fr_0.8fr_1.2fr]">
          <h2 id="footer-compliance" className="text-[15px] font-semibold lg:col-span-4">Compliance</h2>
          <dl className="contents text-[15px]">
            <div>
              <dt className="text-[13px] text-white/75">Manufacturing licence (ICU ventilator)</dt>
              <dd className="mt-1">{company.licence}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-white/75">GSTIN</dt>
              <dd className="mt-1">{company.gst}</dd>
            </div>
          </dl>
          <p className="max-w-[68ch] text-[13px] lg:col-span-2 leading-6 text-white/80">
            Our devices should be used by, or on the advice of, qualified healthcare professionals. Information on this website is for general reference and is not medical advice.
          </p>
        </section>
      </div>

      <div className="bg-[#6a2b40]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-5 text-sm text-white/85 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© {process.env.COPYRIGHT_YEAR} {company.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-7 gap-y-2 max-md:py-2">
            <Link href="/privacy" className={linkStyle}>Privacy Policy</Link>
            <button type="button" onClick={openCookieSettings} className={linkStyle}>Cookie settings</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Column({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h2 className="text-[15px] font-semibold">{title}</h2>
      <ul className="mt-5 space-y-3 max-lg:space-y-6 text-[15px]">{children}</ul>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li>
      <span className="block text-[13px] leading-5 text-white/75">{label}</span>
      {children}
    </li>
  );
}
