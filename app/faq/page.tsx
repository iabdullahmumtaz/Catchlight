import type { Metadata } from "next";
import { FaqCollapse } from "@/components/shared/FaqCollapse";
import { PageHero } from "@/components/shared/PageHero";
import { faqs } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Catchlight retainers, timelines, ad spend, and how we work with in-house teams.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Straight answers."
        copy="If it is not here, use the contact form. We would rather be specific than clever."
      />
      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <FaqCollapse items={faqs} />
      </section>
    </>
  );
}
