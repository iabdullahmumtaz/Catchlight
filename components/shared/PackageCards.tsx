import Link from "next/link";
import { formatMoney } from "@/lib/content/currency";
import { packages } from "@/lib/content/packages";

export function PackageCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {packages.map((tier) => (
        <article
          key={tier.slug}
          className={`glass-card package-card ${tier.featured ? "package-card-featured" : ""}`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              {tier.exposure}
            </p>
            {tier.featured ? (
              <span className="rounded-full bg-gold px-2.5 py-1 text-[11px] font-semibold text-white">
                Most chosen
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 font-display text-3xl text-cream">{tier.name}</h3>
          <p className="mt-3 flex flex-wrap items-baseline gap-1">
            <span className="font-display text-2xl text-gold">
              {tier.usdPrice ? formatMoney(tier.usdPrice, "USD") : "Let’s scope"}
            </span>
            {tier.usdPrice ? (
              <span className="text-sm text-slate">{tier.period} · USD</span>
            ) : null}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate">{tier.summary}</p>
          <ul className="mt-5 flex-1 space-y-2 text-sm text-cream/90">
            {tier.includes.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href={`/proposal?package=${tier.slug}`}
            className={tier.featured ? "pkg-btn" : "pkg-btn-ghost"}
          >
            Request {tier.name}
          </Link>
        </article>
      ))}
    </div>
  );
}
