export type PackageTier = {
  slug: "spark" | "signal" | "spotlight" | "custom";
  name: string;
  exposure: string;
  usdPrice: number | null;
  period: string;
  summary: string;
  bestFor: string;
  featured?: boolean;
  includes: string[];
};

export const packages: PackageTier[] = [
  {
    slug: "spark",
    name: "Spark",
    exposure: "Starter presence",
    usdPrice: 2800,
    period: "/ month",
    summary:
      "Local SEO, one paid channel, and a clean reporting loop so a growing brand can be found and followed up.",
    bestFor: "Founders and local teams ready for consistent demand.",
    includes: [
      "Local SEO and Google Business Profile",
      "One ad channel (Search or Meta)",
      "Landing page and form QA",
      "Monthly performance notes",
      "Email capture + basic nurture",
      "Shared Slack or email support",
    ],
  },
  {
    slug: "signal",
    name: "Signal",
    exposure: "Growth system",
    usdPrice: 6400,
    period: "/ month",
    summary:
      "SEO, ads, and lead generation on one calendar — the exposure tier most Catchlight clients run.",
    bestFor: "Companies that need pipeline, not just traffic.",
    featured: true,
    includes: [
      "SEO + content cadence",
      "Google and Meta media",
      "Lead magnet and routing",
      "CRO tests on key pages",
      "Bi-weekly optimization",
      "Dedicated strategist hours",
    ],
  },
  {
    slug: "spotlight",
    name: "Spotlight",
    exposure: "Full funnel",
    usdPrice: 12000,
    period: "/ month",
    summary:
      "Every major channel, a dedicated pod, and weekly creative plus media reviews. Built for brands that cannot afford a dark month.",
    bestFor: "Multi-location and high-consideration B2B.",
    includes: [
      "Full SEO, ads, social, and email",
      "Lead gen + sales enablement",
      "Weekly creative and media stand-up",
      "Analytics and executive dashboard",
      "Video and influencer as needed",
      "Named strategist and producer",
    ],
  },
  {
    slug: "custom",
    name: "Custom",
    exposure: "Enterprise light",
    usdPrice: null,
    period: "",
    summary:
      "Multi-brand, international, or in-house hybrid teams. We design a studio retainer around your stack and sales motion.",
    bestFor: "Marketing leads who need a partner, not a package.",
    includes: [
      "Discovery and channel mix",
      "In-house collaboration model",
      "Custom SLAs and reporting",
      "Brand and campaign systems",
      "Procurement-friendly scope",
      "Quarterly planning offsites",
    ],
  },
];

export const comparisonRows = [
  { feature: "SEO & content", spark: "Local + 2 pages", signal: "Cluster + monthly", spotlight: "Always-on editorial" },
  { feature: "Paid media", spark: "1 channel", signal: "Search + social", spotlight: "Search, social, LinkedIn" },
  { feature: "Lead generation", spark: "Form + routing", signal: "Offer + nurture", spotlight: "Full funnel + scoring" },
  { feature: "Landing / CRO", spark: "QA pass", signal: "Ongoing tests", spotlight: "Weekly experiments" },
  { feature: "Email", spark: "Welcome only", signal: "Nurture set", spotlight: "Lifecycle program" },
  { feature: "Reporting", spark: "Monthly", signal: "Bi-weekly", spotlight: "Weekly + exec view" },
  { feature: "Strategy hours", spark: "Shared", signal: "Named lead", spotlight: "Dedicated pod" },
  { feature: "Video / creators", spark: "—", signal: "Add-on", spotlight: "Included as needed" },
];

export function getPackage(slug: string) {
  return packages.find((item) => item.slug === slug);
}
