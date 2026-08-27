"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const tiles = [
  { title: "SEO", copy: "Rank for searches that buy", href: "/services/seo" },
  { title: "Ads", copy: "Google, Meta, LinkedIn that pay back", href: "/services/paid-ads" },
  { title: "Lead gen", copy: "Offers and routing that fill the calendar", href: "/services/lead-generation" },
  { title: "All services", copy: "Twelve channels, one studio", href: "/services" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pos, setPos] = useState({ x: 72, y: 28 });
  const [glowOn, setGlowOn] = useState(false);

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    setGlowOn(true);
    setPos({
      x: ((event.clientX - box.left) / box.width) * 100,
      y: ((event.clientY - box.top) / box.height) * 100,
    });
  }

  function onQuickStart(event: React.FormEvent) {
    event.preventDefault();
    const next = email.trim()
      ? `/proposal?email=${encodeURIComponent(email.trim())}`
      : "/proposal";
    router.push(next);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative overflow-hidden"
    >
      <div className="catchlight-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        className="catchlight-orb pointer-events-none absolute inset-0"
        style={{
          opacity: glowOn ? 1 : 0,
          background: `radial-gradient(72px circle at ${pos.x}% ${pos.y}%, rgba(47,91,255,0.16), rgba(255,61,138,0.06) 45%, transparent 72%)`,
        }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-12 md:px-8 md:py-20">
        <div className="md:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-3 py-1 text-xs font-semibold text-gold shadow-[inset_0_1px_0_rgb(255_255_255_/_0.9)] backdrop-blur-xl">
            Worldwide studio · reply in 1 business day
          </p>
          <h1 className="hero-fade mt-5 font-display font-semibold text-cream">
            Get found. Get leads. Get booked.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate md:text-lg md:leading-8">
            SEO, ads, and lead generation in one plan. Start a proposal in two
            minutes. We work with teams in the US, UK, EU, Pakistan, the Gulf, and
            remote-first companies everywhere.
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
            No pitch deck. Tell us the goal — we send a scope.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/packages" className="font-semibold text-gold transition hover:underline">
              See packages
            </Link>
            <span className="text-mist">·</span>
            <Link href="/services" className="font-semibold text-cream transition hover:text-gold">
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
