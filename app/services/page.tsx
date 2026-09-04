import type { Metadata } from "next";
import { CtaBand } from "@/components/home/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { featuredServices, services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Digital marketing services",
  description:
    "Digital marketing, social, ads, SEO, lead generation, conversion, content, video, branding, and more. Vireo covers the full mix.",
};

export default function ServicesPage() {
  const featured = featuredServices();
  const extra = services.filter((service) => !service.featured);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="The full digital mix, under one studio."
        copy="Pick a channel. Every service has a full brief: who it is for, what ships, and how we work."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="font-display text-2xl text-cream">Core services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        {extra.length ? (
          <>
            <h2 className="mt-14 font-display text-2xl text-cream">Also offered</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {extra.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </>
        ) : null}
      </section>
      <CtaBand />
    </>
  );
}
