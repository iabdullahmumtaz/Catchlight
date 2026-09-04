import Link from "next/link";
import { featuredServices, services } from "@/lib/content/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";

export function ServiceStrip() {
  const featured = featuredServices();

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <SectionHeading
        eyebrow="Services"
        title="Every channel, aimed at the same outcome."
        copy="Search, paid, social, email, and conversion, not a buffet of disconnected retainers."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
        <Link
          href="/services"
          className="gel-strip glass-card group flex flex-col justify-between p-5"
          style={{ ["--gel" as string]: "#E24A2B" }}
        >
          <span className="inline-flex w-fit rounded-full bg-gold/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold">
            {services.length} services
          </span>
          <div>
            <h3 className="mt-4 font-display text-xl text-cream transition group-hover:text-gold">
              All services
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate">
              The full mix, including content, video, branding, and influencer. One studio.
            </p>
            <p className="mt-4 text-sm font-semibold text-gold">
              View all {services.length} →
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
}
