import { CtaBand } from "@/components/home/CtaBand";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { InsightsTeaser } from "@/components/home/InsightsTeaser";
import { Process } from "@/components/home/Process";
import { ProofBar } from "@/components/home/ProofBar";
import { ServiceStrip } from "@/components/home/ServiceStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofBar />
      <ServiceStrip />
      <Process />
      <InsightsTeaser />
      <Faq />
      <CtaBand />
    </>
  );
}
