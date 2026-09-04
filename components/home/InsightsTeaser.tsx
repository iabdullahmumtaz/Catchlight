import Link from "next/link";
import { posts } from "@/lib/content/posts";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function InsightsTeaser() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Insights" title="Field notes from the studio." />
          <Link href="/insights" className="footer-all-link">
            All notes →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="glass-card group p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                {post.category} · {post.read}
              </p>
              <h3 className="mt-3 font-display text-xl text-cream transition group-hover:text-gold">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
