import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Catchlight collects and uses information from this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        copy="Plain language for a marketing site. We do not sell your proposal to other agencies."
      />
      <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-slate md:px-8">
        <p>
          {site.legalName} (“Catchlight”) operates {site.url}. When you submit a
          proposal, contact, or newsletter form, we store the details you provide so
          we can reply and, if you ask, start an engagement.
        </p>
        <h2 className="font-display text-2xl text-cream">What we collect</h2>
        <p>
          Name, email, phone, company, project details, and any files or notes you
          include. Analytics tools may collect approximate location, device, and
          pages viewed. We use a honeypot field to ignore obvious spam.
        </p>
        <h2 className="font-display text-2xl text-cream">How we use it</h2>
        <p>
          To respond to you, scope work, send field notes if you subscribed, and
          improve the site. We do not sell personal information. Submissions on this
          demo are saved on the server in a local file — replace that store before
          production if you need a database or email delivery.
        </p>
        <h2 className="font-display text-2xl text-cream">Contact</h2>
        <p>
          Questions: <a className="text-gold" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </>
  );
}
