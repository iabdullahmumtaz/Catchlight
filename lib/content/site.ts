export const site = {
  name: "Catchlight",
  legalName: "Catchlight Studio",
  tagline: "The spark that makes brands unmissable.",
  description:
    "Catchlight is a digital marketing studio for brands worldwide. Search, ads, and lead generation as one system — priced in USD, EUR, GBP, PKR, INR, AED, CAD, or AUD.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://catchlight.studio",
  email: "hello@catchlight.studio",
  phone: "+92 311 1754461",
  phoneAlt: "+1 (415) 555-0148",
  whatsapp: "https://wa.me/923111754461",
  serving: "US, UK, EU, Pakistan, India, the Gulf, Canada, Australia, and remote-first teams",
  address: {
    line1: "Remote-first studio",
    city: "Lahore · San Francisco",
    region: "",
    postal: "",
    country: "Worldwide",
  },
  hours: "Replies within 1 business day, any timezone",
  social: {
    linkedin: "https://www.linkedin.com/company/catchlight-studio",
    instagram: "https://www.instagram.com/catchlight.studio",
    x: "https://x.com/catchlight",
  },
} as const;

export const navLinks = [
  { href: "/packages", label: "Packages" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
