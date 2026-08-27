import Link from "next/link";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
      <div className="cta-band relative overflow-hidden rounded-[1.75rem] px-6 py-10 md:px-10 md:py-12">
        <div className="cta-band-glow" aria-hidden />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.2fr_auto]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75">
              Next · 2 minutes
            </p>
            <h2 className="mt-3 max-w-xl font-display text-3xl text-white md:text-5xl">
              Tell us the goal. We’ll send a scope.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/90">
              Choose a package or a custom mix. We reply within one business day —
              wherever you are.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link href="/proposal" className="cta-solid">
              Start a proposal
            </Link>
            <Link href="/contact" className="cta-ghost">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
