export function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <header className="relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-gold/15 bg-white/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-gold shadow-[0_1px_4px_rgb(15_23_42_/_0.03)]">
          <span className="h-1.5 w-1.5 rounded-full bg-gold pulse-dot" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display font-semibold text-cream">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate md:text-lg md:leading-8">{copy}</p>
      </div>
    </header>
  );
}
