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
    <header className="relative overflow-hidden border-b border-white/50">
      <div className="catchlight-grid pointer-events-none absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-gold/18 blur-2xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display font-semibold text-cream">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate md:text-lg md:leading-8">{copy}</p>
      </div>
    </header>
  );
}
