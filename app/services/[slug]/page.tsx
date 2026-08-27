import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/CtaBand";
import { getService, services, serviceSlugs } from "@/lib/content/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.name,
    description: service.intro,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <header className="border-b border-gold/15">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
            Service
          </p>
          <h1 className="mt-4 max-w-3xl font-display font-semibold text-cream">
            {service.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate md:text-lg md:leading-8">{service.intro}</p>
          <Link href="/proposal" className="btn-flash mt-8 inline-flex h-11 items-center rounded-full px-6 text-sm font-semibold">
            Put this in a proposal
          </Link>
        </div>
      </header>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8">
        <div>
          <h2 className="font-display text-2xl text-cream">Outcomes</h2>
          <ul className="mt-4 space-y-3">
            {service.outcomes.map((item) => (
              <li key={item} className="flex gap-3 text-slate">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl text-cream">What is included</h2>
          <ul className="mt-4 space-y-3">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3 text-slate">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="px-5 py-6 md:px-8">
        <div className="glass-card glass-static mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2 md:grid-cols-4 md:px-8">
          {service.process.map((step, index) => (
            <article key={step.title}>
              <p className="font-mono text-xs text-gold">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-xl text-cream">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate">{step.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="font-display text-2xl text-cream">Also in the mix</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="rounded-full border border-gold/20 px-4 py-2 text-sm text-cream hover:border-gold"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
