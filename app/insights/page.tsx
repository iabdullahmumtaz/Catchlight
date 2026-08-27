import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { posts } from "@/lib/content/posts";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Catchlight field notes on SEO, ads, lead generation, CRO, and how to brief a marketing studio.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Field notes, not a content mill."
        copy="Short pieces from the studio on ranking, buying attention, and booking the calendar."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="glass-card p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                {post.category} · {post.read} · {post.date}
              </p>
              <h2 className="mt-3 font-display text-2xl text-cream">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
