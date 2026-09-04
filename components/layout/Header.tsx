"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ActionIcon } from "rizzui/action-icon";
import { Drawer } from "rizzui/drawer";
import { Logo } from "@/components/shared/Logo";
import { navLinks, site } from "@/lib/content/site";
import { featuredServices, services } from "@/lib/content/services";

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
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openServicesMenu() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  }

  function closeServicesMenu() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 140);
  }

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="nav-glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-5">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={openServicesMenu}
            onMouseLeave={closeServicesMenu}
          >
            <Link
              href="/services"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                pathname.startsWith("/services")
                  ? "bg-primary-lighter text-gold-deep"
                  : "text-cream/80 hover:bg-primary-lighter hover:text-gold"
              }`}
            >
              Services
            </Link>
            {servicesOpen ? (
              <div className="absolute left-0 top-full z-50 w-64 pt-2">
                <div className="nav-dropdown py-1.5">
                  {featuredServices().map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="nav-dropdown-item"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <Link href="/services" className="nav-dropdown-all">
                    All services →
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                pathname === link.href
                  ? "bg-primary-lighter text-gold-deep"
                  : "text-cream/80 hover:bg-primary-lighter hover:text-gold"
              }`}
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
        <div className="flex items-center gap-2 lg:hidden">
          <ActionIcon
            variant="outline"
            className="border-cream/10 text-cream"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon />
          </ActionIcon>
        </div>
      </div>
      <Drawer
        isOpen={open}
        onClose={() => setOpen(false)}
        placement="right"
        customSize={320}
        overlayClassName="bg-cream/40"
        containerClassName="bg-ink"
      >
        <div className="flex h-full flex-col gap-6 overflow-y-auto p-6">
          <div className="flex items-center justify-between">
            <Logo compact />
            <button type="button" className="text-sm text-slate" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <Link href="/services" className="rounded-lg py-2 text-lg font-medium text-cream">
              All services
            </Link>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="rounded-lg py-1.5 pl-3 text-sm text-slate hover:text-gold"
              >
                {service.name}
              </Link>
            ))}
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-lg py-2 text-lg font-medium text-cream">
                {link.label}
              </Link>
            ))}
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
