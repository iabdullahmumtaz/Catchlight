import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { InsightsTeaser } from "@/components/home/InsightsTeaser";
import { Process } from "@/components/home/Process";
import { ProofBar } from "@/components/home/ProofBar";
import { ServiceStrip } from "@/components/home/ServiceStrip";
import { PackageCards } from "@/components/shared/PackageCards";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofBar />
      <ServiceStrip />
      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <SectionHeading
          eyebrow="Packages"
          title="Exposure tiers, not mystery retainers."
          copy="Spark, Signal, Spotlight — named like a camera, priced like a studio. Media spend sits outside the fee."
        />
        <div className="mt-10">
          <PackageCards />
        </div>
      </section>
      <Process />
      <InsightsTeaser />
      <CtaBand />
    </>
  );
}
