import Link from "next/link";
import type { Service } from "@/lib/content/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="gel-strip glass-card group flex flex-col p-5"
      style={{ ["--gel" as string]: service.gel }}
    >
      <span className="inline-flex w-fit rounded-full bg-gold/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold">
        {service.featured ? "Core" : "Also offered"}
      </span>
      <h3 className="mt-4 font-display text-xl text-cream transition group-hover:text-gold">
        {service.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate">{service.short}</p>
    </Link>
  );
}
