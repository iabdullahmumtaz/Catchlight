import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    title: "Brief the work",
    body: "Goals, market, currency, accounts. We will not invent a strategy that ignores how sales actually works.",
  },
  {
    title: "Instrument the funnel",
    body: "Tracking, message match, and the offer. Nothing scales until the conversion event is real.",
  },
  {
    title: "Run the mix",
    body: "SEO, ads, social, and lead gen on one calendar. Creative and technical work in the same stand-up.",
  },
  {
    title: "Read the calendar",
    body: "Weekly notes on what to fund, fix, or stop. Booked conversations are the scoreboard.",
  },
];

export function Process() {
  return (
    <section className="section-alt border-y border-cream/[0.08]">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <SectionHeading
          eyebrow="Process"
          title="Four moves. Order matters."
          copy="This is a sequence, not decoration. Skipping measurement is how budgets disappear."
        />
        <ol className="process-track mt-12">
          {steps.map((step, index) => (
            <li key={step.title} className="process-step">
              <span className="process-step-node">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-xl text-cream">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
