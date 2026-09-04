import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/CtaBand";
import { FaqCollapse } from "@/components/shared/FaqCollapse";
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

  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <header className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/15 bg-white/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-gold shadow-[0_1px_4px_rgb(15_23_42_/_0.03)]">
            <span className="h-1.5 w-1.5 rounded-full bg-gold pulse-dot" />
            Service
          </p>
          <h1 className="mt-4 max-w-3xl font-display font-semibold text-cream">
            {service.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate md:text-lg md:leading-8">
            {service.intro}
          </p>
          <div className="mt-8">
            <Link href="/proposal" className="btn-flash inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold">
              Put this in a proposal
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-3 md:px-8">
        <article className="glass-card glass-static p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">Timeline</p>
          <p className="mt-3 text-sm leading-6 text-slate">{service.timeline}</p>
        </article>
        <article className="glass-card glass-static p-5 md:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">Channels</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {service.channels.map((channel) => (
              <span
                key={channel}
                className="rounded-full border border-gold/20 bg-white/60 px-3 py-1 text-sm text-cream"
              >
                {channel}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-8 md:grid-cols-3 md:px-8 md:py-12">
        <div>
          <h2 className="font-display text-2xl text-cream">Who it is for</h2>
          <ul className="mt-4 space-y-3">
            {service.whoFor.map((item) => (
              <li key={item} className="flex gap-3 text-slate">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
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

      <section className="section-alt border-y border-cream/[0.08] px-5 py-10 md:px-8 md:py-14">
        <ol className="process-track mx-auto max-w-6xl">
          {service.process.map((step, index) => (
            <li key={step.title} className="process-step">
              <span className="process-step-node">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-xl text-cream">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {service.faqs.length ? (
        <section className="mx-auto max-w-3xl px-5 py-12 md:px-8">
          <h2 className="font-display text-2xl text-cream">Questions about {service.name}</h2>
          <div className="mt-6">
            <FaqCollapse items={service.faqs} />
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="font-display text-2xl text-cream">Also in the mix</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="footer-all-link"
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
