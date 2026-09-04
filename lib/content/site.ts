export const site = {
  name: "Vireo",
  legalName: "Vireo Digital",
  tagline: "We turn attention into booked work.",
  description:
    "Vireo is a digital marketing studio. Search, ads, social, and lead generation as one system, scoped from your brief.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vireo.digital",
  email: "hello@vireo.digital",
  phone: "+92 311 1754461",
  phoneAlt: "+1 (415) 555-0148",
  whatsapp: "https://wa.me/923111754461",
  serving: "brands and remote-first teams",
  address: {
    line1: "Remote-first studio",
    city: "",
    region: "",
    postal: "",
    country: "",
  },
  hours: "Replies within 1 business day, any timezone",
  social: {
    linkedin: "https://www.linkedin.com/company/vireo-digital",
    instagram: "https://www.instagram.com/vireo.digital",
    x: "https://x.com/vireodigital",
  },
} as const;

export const navLinks = [
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
