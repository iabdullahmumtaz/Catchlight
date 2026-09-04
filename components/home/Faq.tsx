import { FaqCollapse } from "@/components/shared/FaqCollapse";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { faqs } from "@/lib/content/faq";

export function Faq() {
  return (
    <section id="faq" className="section-alt scroll-mt-24 border-y border-cream/[0.08]">
      <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Straight answers."
          copy="If it is not here, send a brief. We would rather be specific than clever."
        />
        <div className="mt-10">
          <FaqCollapse items={faqs} />
        </div>
      </div>
    </section>
  );
}
