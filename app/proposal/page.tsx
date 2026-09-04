import type { Metadata } from "next";
import { Suspense } from "react";
import { ProposalWizard } from "@/components/forms/ProposalWizard";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Request a proposal",
  description:
    "Brief Vireo on your SEO, ads, and lead generation needs. A short form. We reply with a custom scope.",
};

export default function ProposalPage() {
  return (
    <>
      <PageHero
        eyebrow="Proposal"
        title="Tell us the goal."
        copy="Your details, a budget, and a brief. We reply within one business day."
      />
      <section className="mx-auto max-w-2xl px-5 py-12 md:px-8 md:py-16">
        <Suspense
          fallback={<div className="form-shell glass-card text-cream">Loading the form…</div>}
        >
          <ProposalWizard />
        </Suspense>
      </section>
    </>
  );
}
