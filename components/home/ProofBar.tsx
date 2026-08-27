const stats = [
  { value: "4.2×", label: "median pipeline lift in year one" },
  { value: "21 days", label: "typical time to first qualified lead" },
  { value: "8", label: "currencies you can budget in" },
  { value: "1 day", label: "typical first reply, any timezone" },
];

export function ProofBar() {
  return (
    <section className="px-5 py-6 md:px-8">
      <div className="glass-card glass-static mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-3xl text-gold md:text-4xl">{stat.value}</p>
            <p className="mt-2 text-sm leading-6 text-slate">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
