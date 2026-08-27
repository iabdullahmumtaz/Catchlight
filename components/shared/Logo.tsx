import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gold shadow-[0_8px_20px_rgb(47_91_255_/_0.35)]">
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gel" />
        <span className="h-[15px] w-[15px] rounded-full border-2 border-white/90" />
      </span>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.2rem] font-semibold tracking-tight text-cream">
            Catchlight
          </span>
          <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
            Digital studio
          </span>
        </span>
      ) : null}
    </Link>
  );
}
