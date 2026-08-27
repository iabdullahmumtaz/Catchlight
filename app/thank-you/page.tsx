import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const proposal = from === "proposal";

  return (
    <section className="mx-auto max-w-2xl px-5 py-20 text-center md:px-8 md:py-24">
      <div className="glass-card glass-static p-8 md:p-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          Received
        </p>
        <h1 className="mt-4 font-display font-semibold text-cream">
          {proposal ? "The brief is on the desk." : "Message received."}
        </h1>
        <p className="mt-5 leading-8 text-slate">
          {proposal
            ? "A strategist will reply within one business day with a package recommendation or a few clarifying questions."
            : "We read every note. If it is urgent, email hello@catchlight.studio with the same thread."}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-flash inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold">
            Back to the studio
          </Link>
          <Link
            href="/insights"
            className="inline-flex h-11 items-center justify-center rounded-full border border-gold/25 bg-white/50 px-6 text-sm font-semibold text-cream"
          >
            Read field notes
          </Link>
        </div>
      </div>
    </section>
  );
}
