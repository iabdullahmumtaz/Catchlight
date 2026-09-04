import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/CtaBand";
import { getPost, posts, postSlugs } from "@/lib/content/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return postSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Insights" };
  return { title: post.title, description: post.excerpt };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
          {post.category} · {post.read} · {post.date}
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-cream md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate">{post.excerpt}</p>
        <div className="mt-10 space-y-6 text-base leading-8 text-slate">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </article>
      <section className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
        <h2 className="font-display text-2xl text-cream">Keep reading</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {more.map((item) => (
            <Link
              key={item.slug}
              href={`/insights/${item.slug}`}
              className="rounded-2xl border border-gold/12 p-4 text-sm text-slate hover:border-gold"
            >
              <span className="block font-display text-lg text-cream">{item.title}</span>
              {item.excerpt}
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
