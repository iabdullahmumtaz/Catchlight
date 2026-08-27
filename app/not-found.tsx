import Link from "next/link";
import { Button } from "rizzui/button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center md:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl text-cream">This frame is empty.</h1>
      <p className="mt-4 text-slate">
        The page is not on the site. Try services, packages, or the studio home.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button as={Link} href="/" className="btn-flash rounded-full">
          Home
        </Button>
        <Button
          as={Link}
          href="/services"
          variant="outline"
          className="rounded-full border-gold/30 text-cream"
        >
          Services
        </Button>
      </div>
    </section>
  );
}
