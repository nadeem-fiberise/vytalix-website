import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 max-md:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-burgundy">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">That page is not on this site</h1>
      <p className="mt-4 text-muted">Try the product range, or go back to the homepage.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-full bg-burgundy px-4 py-2 text-sm font-semibold max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:px-6 text-white">Home</Link>
        <Link href="/products" className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:px-6">Products</Link>
      </div>
    </div>
  );
}
