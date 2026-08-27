import type { Metadata } from "next";
import { CtaBand } from "@/components/home/CtaBand";
import { FaqCollapse } from "@/components/shared/FaqCollapse";
import { PackageCards } from "@/components/shared/PackageCards";
import { PackageTable } from "@/components/shared/PackageTable";
import { PageHero } from "@/components/shared/PageHero";
import { packageFaqs } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Catchlight packages: Spark, Signal, Spotlight, and Custom. Choose your currency on the proposal form.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Packages"
        title="Spark, Signal, Spotlight."
        copy="Starting prices below are in USD. Request a package with your details and a brief — or start a proposal and add your budget. Nothing is auto-selected."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <PackageCards />
        <h2 className="mt-16 font-display text-3xl text-cream">Compare the tiers</h2>
        <p className="mt-3 max-w-2xl text-slate">
          Scroll sideways on small screens. Signal is the default for teams who need
          pipeline, not just presence.
        </p>
        <div className="mt-8">
          <PackageTable />
        </div>
        <h2 className="mt-16 font-display text-3xl text-cream">Package questions</h2>
        <div className="mt-6 max-w-3xl">
          <FaqCollapse items={packageFaqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
