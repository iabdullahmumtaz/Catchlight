import type { Metadata } from "next";
import { CtaBand } from "@/components/home/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { team, values } from "@/lib/content/team";

export const metadata: Metadata = {
  title: "About the studio",
  description:
    "Catchlight is a worldwide digital marketing studio. We light SEO, ads, and lead generation as one system.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A studio, not a slide factory."
        copy="Catchlight started because too many retainers looked expensive and measured nothing. We still treat campaigns like a set: light, blocking, then action."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-cream">Why Catchlight</h2>
            <p className="mt-4 leading-8 text-slate">
              In photography, the catchlight is the spark in the eye that makes a
              portrait feel alive. Brands need the same thing in the feed, the SERP,
              and the inbox. We named the studio after that spark — and we refuse to
              ship work that does not produce it.
            </p>
            <p className="mt-4 leading-8 text-slate">
              The team is remote-first across Lahore and San Francisco, and we work
              with operators worldwide who want search, media, and sales conversations
              to share one story. You will not get a junior shuffle after the pitch.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <article
                key={value.title}
                className="glass-card p-5"
              >
                <h3 className="font-display text-lg text-cream">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
        <h2 className="mt-16 font-display text-3xl text-cream">The pod</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <article
              key={person.name}
              className="glass-card p-5"
            >
              <div className="mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-gold to-navy" />
              <h3 className="font-display text-xl text-cream">{person.name}</h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
                {person.role}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
