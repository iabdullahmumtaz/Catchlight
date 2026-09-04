"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const tiles = [
  { title: "SEO & Local", copy: "Rank for searches that buy", href: "/services/seo-local-seo" },
  { title: "Meta & Google", copy: "Ads that pay back", href: "/services/meta-google-ads" },
  { title: "Lead gen", copy: "Offers that fill the calendar", href: "/services/lead-generation" },
  { title: "All services", copy: "The full mix, one studio", href: "/services" },
];

export function Hero() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  function onQuickStart(event: React.FormEvent) {
    event.preventDefault();
    const next = email.trim()
      ? `/proposal?email=${encodeURIComponent(email.trim())}`
      : "/proposal";
    router.push(next);
  }

  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-12 md:px-8 md:py-20">
        <div className="md:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/15 bg-white/80 px-3 py-1 text-xs font-semibold text-gold shadow-[0_1px_4px_rgb(15_23_42_/_0.03)]">
            <span className="h-1.5 w-1.5 rounded-full bg-gold pulse-dot" />
            Reply in 1 business day
          </p>
          <h1 className="hero-fade mt-5 font-display font-semibold text-cream">
            Get found. Get leads. Get booked.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate md:text-lg md:leading-8">
            SEO, Meta and Google ads, social, and lead generation in one plan.
            Tell us the goal. We send a scope.
          </p>
          <form
            onSubmit={onQuickStart}
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Work email"
              className="hero-email h-12 w-full flex-1 rounded-full bg-ink px-5 text-sm text-cream placeholder:text-mist"
            />
            <button type="submit" className="btn-flash h-12 shrink-0 rounded-full px-7 text-sm font-semibold">
              Get a proposal
            </button>
          </form>
          <p className="mt-3 text-sm text-slate">
            No pitch deck. A short brief is enough to start.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/services" className="font-semibold text-gold transition hover:underline">
              See services
            </Link>
          </div>
        </div>
        <aside className="md:col-span-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {tiles.map((tile) => (
              <Link key={tile.title} href={tile.href} className="hero-tile group">
                <p className="hero-tile-title">{tile.title}</p>
                <p className="hero-tile-copy">{tile.copy}</p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
