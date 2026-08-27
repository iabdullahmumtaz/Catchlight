import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    title: "Brief the lamp",
    body: "Goals, market, currency, accounts. We will not invent a strategy that ignores how sales actually works.",
  },
  {
    title: "Light the set",
    body: "Tracking, message match, and the offer. Nothing scales until the conversion event is real.",
  },
  {
    title: "Run the scene",
    body: "SEO, ads, and lead gen on one calendar. Creative and technical work in the same stand-up.",
  },
  {
    title: "Read the exposure",
    body: "Weekly notes on what to fund, fix, or stop. The calendar is the scoreboard.",
  },
];

export function Process() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <SectionHeading
        eyebrow="Process"
        title="Four moves. Order matters."
        copy="This is a sequence, not decoration. Skipping measurement is how budgets disappear."
      />
      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="glass-card p-5"
          >
            <p className="font-mono text-xs text-gold">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-display text-xl text-cream">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
