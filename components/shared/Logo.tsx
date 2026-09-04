import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="logo-mark relative grid h-10 w-10 place-items-center rounded-2xl bg-gold shadow-[0_3px_8px_rgb(43_125_233_/_0.12)]">
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gel" />
        <svg viewBox="0 0 18 18" className="h-4 w-4 text-white" aria-hidden>
          <path
            d="M3 13.5c3.2-1.1 5.4-4.2 6.1-8.2.4 3.2 1.8 5.8 4.9 7.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.25rem] font-semibold tracking-tight text-cream">
            Vireo
          </span>
          <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
            Digital studio
          </span>
        </span>
      ) : null}
    </Link>
  );
}
