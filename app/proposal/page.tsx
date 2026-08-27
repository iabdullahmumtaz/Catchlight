import type { Metadata } from "next";
import { Suspense } from "react";
import { ProposalWizard } from "@/components/forms/ProposalWizard";
import { PageHero } from "@/components/shared/PageHero";
import { packages } from "@/lib/content/packages";

export const metadata: Metadata = {
  title: "Request a proposal",
  description:
    "Brief Catchlight on your SEO, ads, and lead generation needs. A short form — we reply with a package or a custom scope.",
};

export default async function ProposalPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; email?: string }>;
}) {
  const params = await searchParams;
  const selected = packages.find((item) => item.slug === params.package);

  return (
    <>
      <PageHero
        eyebrow={selected ? selected.name : "Proposal"}
        title={selected ? `Request ${selected.name}.` : "Tell us the scene."}
        copy={
          selected
            ? "Your details and a short brief. That’s it — the package is already chosen."
            : "Your details, a budget, and a brief. Nothing is pre-selected. We reply within one business day."
        }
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
