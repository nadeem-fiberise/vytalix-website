"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DemoLink } from "@/components/DemoDialog";
import { useEffect, useState } from "react";

const featured = [
  { href: "/products/avac-pro", name: "Pro Ventilator", category: "ICU ventilator" },
  { href: "/products/agvac-suction", name: "Suction Pump", category: "Surgical suction" },
];

const links = [
  { href: "/about", label: "About Us" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (pathname === "/ventilator") return null;

  return (
    <header className="sticky top-0 z-50 overflow-visible border-b border-black/5 bg-white/90 text-ink backdrop-blur-md">
      <div className={`mx-auto flex h-[76px] max-w-[1440px] items-center px-6 lg:px-10 ${pathname === "/" ? "home-header-bar" : ""}`}>
        <Link href="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="text-[1.7rem] font-medium tracking-[-0.03em] text-burgundy">Vytalix</span>
          <span className="text-[1.7rem] font-medium tracking-[-0.03em] text-muted">Medical</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-10 text-[17px] lg:flex xl:gap-14">
          <div className="group relative">
            <Link href="/products" className="inline-flex items-center gap-1.5 py-6" aria-haspopup="true">
              Products
              <Caret />
            </Link>
            <div className="invisible absolute left-1/2 top-full z-[80] w-72 -translate-x-1/2 pt-1 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-2xl bg-white p-2 text-ink shadow-[0_16px_50px_rgba(0,0,0,0.16)]">
                {featured.map((product) => (
                  <Link key={product.href} href={product.href} className="block rounded-xl px-3 py-2.5 hover:bg-[#f6f6f6]">
                    <span className="block text-[15px] font-semibold">{product.name}</span>
                    <span className="block text-xs text-muted">{product.category}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {links.slice(0, 2).map((link) => (
            <Link key={link.href} href={link.href} className="py-6">
              {link.label}
            </Link>
          ))}
          <Link href="/news" className="py-6">News and Blog</Link>
          <Link href="/contact" className="py-6">Contact Us</Link>
          <DemoLink className="inline-flex h-11 items-center justify-center rounded-full bg-burgundy px-5 text-[15px] font-medium text-white transition hover:bg-[#6a2b40]">
            Book Demo
          </DemoLink>
        </nav>
        <button
          type="button"
          className="ml-auto rounded-full border border-black/15 min-h-11 px-5 text-[15px] lg:hidden"
          aria-expanded={open}
          onClick={() => {
            setOpen((value) => !value);
            setProductsOpen(false);
          }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <div className="border-t border-black/5 max-h-[calc(100dvh-77px)] overflow-y-auto overscroll-contain bg-white px-6 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col divide-y divide-line text-[17px]">
            <button
              type="button"
              className="flex min-h-13 w-full items-center justify-between"
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen((value) => !value)}
            >
              Products
              <Caret className={`transition-transform ${productsOpen ? "rotate-180" : ""}`} />
            </button>
            {productsOpen &&
              featured.map((product) => (
                <Link key={product.href} href={product.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center pl-4 text-base text-muted">
                  {product.name}
                </Link>
              ))}
            <Link href="/about" onClick={() => setOpen(false)} className="flex min-h-13 items-center">About Us</Link>
            <Link href="/careers" onClick={() => setOpen(false)} className="flex min-h-13 items-center">Careers</Link>
            <Link href="/news" onClick={() => setOpen(false)} className="flex min-h-13 items-center">News and Blog</Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="flex min-h-13 items-center">Contact Us</Link>
            <DemoLink onClick={() => setOpen(false)} className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-burgundy px-5 text-[15px] font-medium text-white">
              Book Demo
            </DemoLink>
          </div>
        </div>
      )}
    </header>
  );
}

function Caret({ className = "" }: { className?: string }) {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden className={`opacity-80 ${className}`}>
      <path d="M1 1.2 5 4.8 9 1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

