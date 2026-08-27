export function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-cream md:text-4xl">
        {title}
      </h2>
      {copy ? <p className="mt-4 text-base leading-7 text-slate md:text-lg">{copy}</p> : null}
    </div>
  );
}
