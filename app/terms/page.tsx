import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Catchlight website and proposal process.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        copy="Using this site means you agree to these terms. Engagements are covered by a separate statement of work."
      />
      <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-slate md:px-8">
        <p>
          Content on this website is for information. Package prices are starting
          points and may change after a brief. Case studies illustrate our method;
          results depend on your market, offer, and operations.
        </p>
        <h2 className="font-display text-2xl text-cream">Proposals</h2>
        <p>
          Submitting a proposal does not create a contract. We may decline work that
          we cannot do well. Paid media budgets are billed by the platforms, not
          included in retainers unless a statement of work says otherwise.
        </p>
        <h2 className="font-display text-2xl text-cream">Intellectual property</h2>
        <p>
          Catchlight name, catchlight mark, and site design are ours. Do not copy
          the studio identity. Client work remains the client’s per contract.
        </p>
        <p>
          Questions: <a className="text-gold" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </>
  );
}
