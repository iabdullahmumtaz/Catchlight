import Link from "next/link";
import { services } from "@/lib/content/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";

export function ServiceStrip() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Every channel, aimed at the same scene."
          copy="Search, paid, social, email, and conversion — not a buffet of disconnected retainers."
        />
        <Link href="/services" className="text-sm text-gold hover:underline">
          All services
        </Link>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </section>
  );
}
