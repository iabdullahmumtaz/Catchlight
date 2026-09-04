"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/shared/Logo";
import { site } from "@/lib/content/site";
import { services } from "@/lib/content/services";
import { submitSiteForm } from "@/lib/submit-form";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    try {
      await submitSiteForm({
        subject: "Vireo: field notes signup",
        name: "Newsletter",
        email,
        message: "Field notes signup",
        extra: { form: "newsletter" },
      });
      setStatus("ok");
      setEmail("");
    } catch {
      setStatus("err");
    }
  }

  return (
    <footer className="relative border-t border-cream/[0.08] bg-fill/70 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-4 md:px-8">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate">
            {site.tagline} We work with {site.serving}.
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Services
          </p>
          <ul className="mt-4 space-y-2">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="footer-link text-sm">
                  {service.name}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link href="/services" className="footer-all-link">
                All services →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Studio
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About"],
              ["/insights", "Insights"],
              ["/#faq", "FAQ"],
              ["/contact", "Contact"],
              ["/privacy", "Privacy"],
              ["/terms", "Terms"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Field notes
          </p>
          <p className="mt-4 text-sm leading-6 text-slate">
            Occasional notes on SEO, ads, and the calendar, not a weekly dump.
          </p>
          <form onSubmit={onSubmit} className="mt-4 space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Work email"
              className="hero-email h-11 w-full rounded-full bg-white/70 px-4 text-sm text-cream"
            />
            <button type="submit" className="btn-flash h-11 w-full rounded-full text-sm font-semibold">
              Subscribe
            </button>
            {status === "ok" ? (
              <p className="text-xs text-green">You are on the list.</p>
            ) : null}
            {status === "err" ? (
              <p className="text-xs text-red">Could not subscribe. Try again.</p>
            ) : null}
          </form>
          <p className="mt-6 text-sm text-slate">
            {site.address.line1}
            <br />
            <a href={`mailto:${site.email}`} className="footer-link">
              {site.email}
            </a>
            <br />
            <a href={site.whatsapp} className="footer-link" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-cream/[0.08] py-5 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-slate">
        © {new Date().getFullYear()} {site.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
