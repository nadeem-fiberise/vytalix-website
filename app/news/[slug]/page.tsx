import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/content";

export const instant = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function NewsArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 max-md:px-6 max-md:py-10">
      <Link href="/news" className="text-sm font-semibold text-burgundy max-md:inline-flex max-md:min-h-11 max-md:items-center">News and Blog</Link>
      <p className="mt-6 max-md:mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy">{post.category}</p>
      <h1 className="mt-3 max-md:text-[2rem] max-md:leading-tight text-4xl font-semibold tracking-tight md:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm text-muted">{post.date} · {post.read} read · Vytalix Medical</p>
      <p className="mt-8 text-lg leading-8">{post.excerpt}</p>
      <div className="mt-8 space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-base leading-8 text-muted">{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm leading-6 text-muted">
        This note is general information for professional readers. It is not a direction to change ventilation, suction, or compression settings.
      </p>
      <div className="mt-12 border-t border-line pt-8">
        <h2 className="text-xl font-semibold">Continue reading</h2>
        <div className="mt-4 grid gap-3">
          {more.map((item) => (
            <Link key={item.slug} href={`/news/${item.slug}`} className="text-burgundy max-md:py-2">
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
