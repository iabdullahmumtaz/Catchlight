import { services } from "@/lib/content/services";

const stats = [
  { value: "4.2×", label: "median pipeline lift in year one" },
  { value: "21 days", label: "typical time to first qualified lead" },
  { value: String(services.length), label: "services with a full brief" },
  { value: "1 day", label: "typical first reply, any timezone" },
];

export function ProofBar() {
  return (
    <section className="px-5 py-6 md:px-8">
      <div className="stats-glass-bar mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-cream/[0.08] sm:grid-cols-4 sm:divide-y-0">
        {stats.map((stat) => (
          <div key={stat.label} className="stats-glass-item">
            <p className="stat-card-value">{stat.value}</p>
            <p className="stat-card-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
