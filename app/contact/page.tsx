import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Vireo about SEO, ads, social, and lead generation. WhatsApp, email, or a 2-minute proposal.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Write the studio."
        copy="New work, existing accounts, press. Name, email, and a message. We reply within a day."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
        <div>
          <h2 className="font-display text-2xl text-cream">Reach the studio</h2>
          <p className="mt-4 leading-7 text-slate">
            {site.address.line1}
            <br />
            We work with {site.serving}.
          </p>
          <p className="mt-4 text-slate">{site.hours}</p>
          <p className="mt-6 space-y-2 text-cream">
            <a className="block hover:text-gold" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="block hover:text-gold" href={`tel:${site.phone.replace(/\s/g, "")}`}>
              {site.phone}
            </a>
            <a className="block hover:text-gold" href={site.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp the studio
            </a>
          </p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
