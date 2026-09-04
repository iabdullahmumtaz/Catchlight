"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/content/site";

export function MobileCta() {
  const pathname = usePathname();
  if (pathname === "/proposal" || pathname === "/thank-you") return null;

  return (
    <div className="glass-mobile fixed inset-x-0 bottom-0 z-40 border-t border-cream/[0.08] p-3 lg:hidden">
      <div className="mx-auto flex max-w-6xl gap-2">
        <Link href="/proposal" className="btn-flash flex h-11 flex-1 items-center justify-center rounded-full text-sm font-semibold">
          Get a proposal
        </Link>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center rounded-full border border-cream/10 bg-white px-4 text-sm font-semibold text-cream"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
