"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ActionIcon } from "rizzui/action-icon";
import { Drawer } from "rizzui/drawer";
import { Logo } from "@/components/shared/Logo";
import { navLinks, site } from "@/lib/content/site";
import { services } from "@/lib/content/services";

function MenuIcon() {
  return (
    <span className="relative block h-4 w-5">
      <span className="absolute left-0 top-0.5 h-0.5 w-5 rounded-full bg-cream" />
      <span className="absolute left-0 top-2 h-0.5 w-5 rounded-full bg-cream" />
      <span className="absolute left-0 top-3.5 h-0.5 w-3.5 rounded-full bg-cream" />
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header className="glass-nav sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className={`text-sm font-medium ${pathname.startsWith("/services") ? "text-gold" : "text-cream/80 hover:text-gold"}`}
            >
              Services
            </Link>
            {servicesOpen ? (
              <div className="absolute left-1/2 top-full z-50 w-[min(38rem,calc(100vw-2rem))] -translate-x-1/2 pt-4">
                <div className="glass-card grid grid-cols-1 gap-1 p-3 sm:grid-cols-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="rounded-xl px-3 py-2.5 hover:bg-white/60"
                    >
                      <p className="text-sm font-medium text-cream">{service.name}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate">
                        {service.short}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium ${pathname === link.href ? "text-gold" : "text-cream/80 hover:text-gold"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="hidden text-sm font-medium text-slate hover:text-gold xl:inline"
          >
            {site.phone}
          </a>
          <Link href="/proposal" className="btn-flash inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold">
            Get a proposal
          </Link>
        </div>
        <ActionIcon
          variant="outline"
          className="border-cream/10 text-cream lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <MenuIcon />
        </ActionIcon>
      </div>
      <Drawer
        isOpen={open}
        onClose={() => setOpen(false)}
        placement="right"
        customSize={300}
        overlayClassName="bg-cream/40"
        containerClassName="bg-ink"
      >
        <div className="flex h-full flex-col gap-6 p-6">
          <div className="flex items-center justify-between">
            <Logo compact />
            <button type="button" className="text-sm text-slate" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <Link href="/services" className="rounded-lg py-2 text-lg font-medium text-cream">
              Services
            </Link>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-lg py-2 text-lg font-medium text-cream">
                {link.label}
              </Link>
            ))}
            <Link href="/faq" className="rounded-lg py-2 text-lg font-medium text-cream">
              FAQ
            </Link>
          </nav>
          <Link href="/proposal" className="btn-flash mt-auto inline-flex h-11 items-center justify-center rounded-full text-sm font-semibold">
            Get a proposal
          </Link>
          <a href={`mailto:${site.email}`} className="text-sm text-slate">
            {site.email}
          </a>
        </div>
      </Drawer>
    </header>
  );
}
