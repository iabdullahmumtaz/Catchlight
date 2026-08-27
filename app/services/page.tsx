import type { Metadata } from "next";
import { CtaBand } from "@/components/home/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Digital marketing services",
  description:
    "SEO, paid ads, lead generation, social, content, email, CRO, branding, analytics, reputation, video, and influencer — Catchlight covers the full digital mix.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="The full digital mix, under one lamp."
        copy="Pick a channel or a package. Every service page is written to convert, then measured against the calendar — not vanity charts."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
