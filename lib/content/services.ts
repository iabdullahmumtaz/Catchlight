export type Service = {
  slug: string;
  name: string;
  short: string;
  gel: string;
  headline: string;
  intro: string;
  outcomes: string[];
  includes: string[];
  process: { title: string; body: string }[];
};

export const services: Service[] = [
  {
    slug: "seo",
    name: "Search Engine Optimization",
    short: "Technical, local, and content SEO that compounds.",
    gel: "#2F5BFF",
    headline: "Rank for the searches that actually buy.",
    intro:
      "We treat SEO as a system: crawl health, page intent, and content that earns links. Catchlight maps the queries your buyers use, then builds pages and authority until those queries become pipeline.",
    outcomes: [
      "Qualified organic traffic, not vanity rankings",
      "Technical debt cleared so pages can actually index",
      "Local pack visibility for multi-location brands",
      "Editorial calendar tied to commercial keywords",
    ],
    includes: [
      "Technical audit and crawl budget fixes",
      "Keyword and intent mapping",
      "On-page architecture and internal links",
      "Local SEO and Google Business Profile",
      "Content briefs and optimization",
      "Monthly ranking and conversion reporting",
    ],
    process: [
      { title: "Baseline", body: "Crawl, Search Console, analytics, and competitor gap in one scorecard." },
      { title: "Fix the pipes", body: "Indexation, speed, schema, and information architecture before more content." },
      { title: "Publish with intent", body: "Pages and articles mapped to funnel stages, not generic blogs." },
      { title: "Compound", body: "Links, refreshes, and internal linking on a monthly cadence." },
    ],
  },
  {
    slug: "paid-ads",
    name: "Paid Ads",
    short: "Google, Meta, and LinkedIn media that pays for itself.",
    gel: "#4D73FF",
    headline: "Buy attention with the same precision as a studio light.",
    intro:
      "Paid media is wasted when creative, audience, and landing pages are treated as separate jobs. We run Google, Meta, and LinkedIn as one media plan with creative tests and conversion tracking that finance can trust.",
    outcomes: [
      "Lower cost per qualified lead",
      "Creative that matches search and social intent",
      "Clean conversion tracking and offline import",
      "Budget shifted toward winners every week",
    ],
    includes: [
      "Account and tracking rebuild",
      "Search, Performance Max, and paid social",
      "LinkedIn for B2B demand",
      "Creative sprints and hook testing",
      "Landing page collaboration",
      "Weekly optimization notes",
    ],
    process: [
      { title: "Instrument", body: "Pixels, enhanced conversions, and CRM events before spend scales." },
      { title: "Structure", body: "Campaigns split by intent, not by leftover naming from last year." },
      { title: "Test", body: "One variable at a time: hook, offer, audience, landing." },
      { title: "Scale", body: "Budget follows proven combinations, not hunches." },
    ],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    short: "Offers, funnels, and follow-up that fill the calendar.",
    gel: "#FF3D8A",
    headline: "Leads are a product. We design that product.",
    intro:
      "Lead gen fails when the offer is vague and the follow-up is slow. We build magnets, landing pages, qualification, and routing so sales talks to people who already understand the next step.",
    outcomes: [
      "A clear offer people will trade an email or call for",
      "Funnels that qualify before they clog the CRM",
      "Speed-to-lead under five minutes",
      "Reporting on booked meetings, not form dumps",
    ],
    includes: [
      "Offer and magnet design",
      "Landing pages and thank-you flows",
      "Forms, chat, and call tracking",
      "CRM and calendar routing",
      "Nurture sequences for cold leads",
      "Lead scoring and feedback loops",
    ],
    process: [
      { title: "Offer", body: "What the buyer gets, why now, and what happens after they raise a hand." },
      { title: "Capture", body: "Pages, ads, and SEO all point at the same conversion event." },
      { title: "Qualify", body: "Questions, scoring, and routing that protect sales time." },
      { title: "Follow through", body: "Human + automated follow-up until the meeting is booked." },
    ],
  },
  {
    slug: "social-media",
    name: "Social Media Marketing",
    short: "Channels with a point of view, not a content treadmill.",
    gel: "#2F5BFF",
    headline: "Social that sounds like the brand, not a template.",
    intro:
      "We pick the platforms your buyers already scroll, then build a cadence of proof, personality, and offers. Catchlight is not a 30-post-a-month factory — it is a studio for distinctive social presence.",
    outcomes: [
      "A recognizable voice across LinkedIn, Instagram, and beyond",
      "Content tied to campaigns, not random posting",
      "Community replies that convert curiosity",
      "Paid amplification of organic winners",
    ],
    includes: [
      "Channel strategy and voice guide",
      "Monthly content systems",
      "Short-form video direction",
      "Community management",
      "Creator and employee advocacy",
      "Social listening snapshots",
    ],
    process: [
      { title: "Position", body: "Who you speak to, what you refuse to sound like, and proof you can show." },
      { title: "System", body: "Pillars, formats, and a production board that the team can actually run." },
      { title: "Publish", body: "Native posts, carousels, and clips with a weekly review." },
      { title: "Amplify", body: "Boost what lands. Kill what does not." },
    ],
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    short: "Editorial that earns search, trust, and sales conversations.",
    gel: "#7B93FF",
    headline: "Content with a job: rank, teach, and convert.",
    intro:
      "Catchlight writes like a studio, not a content mill. Every piece has a keyword, a reader, and a next action — from comparison pages to field notes your sales team can send.",
    outcomes: [
      "Pages that rank and still read like a human wrote them",
      "Assets sales actually uses",
      "Thought leadership with a spine, not fluff",
      "A library that compounds instead of rotting",
    ],
    includes: [
      "Editorial strategy and topic clusters",
      "Website and blog production",
      "Case studies and proof decks",
      "Comparison and alternative pages",
      "Refresh of decaying content",
      "Distribution with SEO and social",
    ],
    process: [
      { title: "Map", body: "Clusters around money keywords and sales objections." },
      { title: "Brief", body: "Angle, sources, CTA, and internal links before a word is drafted." },
      { title: "Craft", body: "Draft, edit, design, and schema in one pass." },
      { title: "Keep alive", body: "Quarterly refreshes so winners stay winners." },
    ],
  },
  {
    slug: "email-automation",
    name: "Email & Automation",
    short: "Lifecycle email that feels personal at scale.",
    gel: "#FF3D8A",
    headline: "The inbox is still the most owned channel you have.",
    intro:
      "We build welcome, nurture, abandoned, and revenue sequences with clean lists and honest consent. Automation should sound like a sharp account lead, not a drip of filler.",
    outcomes: [
      "Welcome flows that set the offer in motion",
      "Nurture that answers objections before the call",
      "Recovered carts, quotes, and stalled deals",
      "List hygiene that protects deliverability",
    ],
    includes: [
      "ESP and CRM architecture",
      "Welcome and lead nurture",
      "Broadcast strategy",
      "Behavioral automations",
      "Deliverability basics",
      "Creative and testing",
    ],
    process: [
      { title: "Audit", body: "List health, suppression, and which flows actually fire." },
      { title: "Map journeys", body: "New, warm, customer, and win-back — each with a job." },
      { title: "Write and wire", body: "Copy, design, and triggers in the ESP you already use." },
      { title: "Tune", body: "Open, click, and reply quality — not vanity send volume." },
    ],
  },
  {
    slug: "cro",
    name: "CRO & Landing Pages",
    short: "Pages that convert the traffic you already paid for.",
    gel: "#2F5BFF",
    headline: "Stop sending expensive traffic to a shrug.",
    intro:
      "Conversion is lighting and blocking: headline, proof, form, and speed. We rebuild landing pages and run tests until the same ad budget produces more conversations.",
    outcomes: [
      "Higher conversion rate on key pages",
      "Forms that ask only what sales needs",
      "Message match from ad to page",
      "A test backlog, not one-off redesigns",
    ],
    includes: [
      "Funnel and heatmap review",
      "Landing page design and copy",
      "A/B and multivariate tests",
      "Form and checkout UX",
      "Speed and mobile pass",
      "Experiment reporting",
    ],
    process: [
      { title: "Diagnose", body: "Where people hesitate: copy, trust, friction, or the offer itself." },
      { title: "Rebuild", body: "A page that matches the click, with proof above the fold." },
      { title: "Test", body: "Hypotheses, not opinions. One change, measured." },
      { title: "Roll out", body: "Winners become the site. Losers become notes." },
    ],
  },
  {
    slug: "branding",
    name: "Branding",
    short: "Positioning, voice, and visual system for campaigns.",
    gel: "#FF3D8A",
    headline: "A brand people can recognize in a scroll.",
    intro:
      "Catchlight branding is built for marketing, not a dusty PDF. Positioning, voice, and a visual kit that holds up in ads, landing pages, and sales decks.",
    outcomes: [
      "A sentence that explains why you exist",
      "Voice that writers and media buyers can use",
      "A compact visual system for digital",
      "Campaigns that look related, not random",
    ],
    includes: [
      "Positioning workshop",
      "Messaging house and taglines",
      "Voice and example lines",
      "Color, type, and motion notes",
      "Campaign kit",
      "Brand site collaboration",
    ],
    process: [
      { title: "Listen", body: "Customers, competitors, and the story you keep repeating by accident." },
      { title: "Name the difference", body: "One sharp position, not seven adjectives." },
      { title: "Give it form", body: "Words and visuals that survive a 15-second ad." },
      { title: "Hand off", body: "A kit the team can actually open on Monday." },
    ],
  },
  {
    slug: "analytics",
    name: "Analytics & Tracking",
    short: "Measurement finance and marketing can both believe.",
    gel: "#5C6578",
    headline: "If the numbers are wrong, every decision is theater.",
    intro:
      "We implement GA4, GTM, server-side where it helps, and CRM revenue views. Catchlight reporting answers what to do next week, not what happened in a vanity dashboard.",
    outcomes: [
      "Events that match real business actions",
      "Ads platforms fed accurate conversions",
      "Dashboards leadership will actually open",
      "Consent-aware collection",
    ],
    includes: [
      "Tracking plan and event taxonomy",
      "GA4, GTM, and ads pixels",
      "Enhanced conversions / CAPI",
      "Looker or Looker-style reporting",
      "UTM and campaign hygiene",
      "Quarterly measurement reviews",
    ],
    process: [
      { title: "Define", body: "Leads, MQLs, pipeline, and revenue — named the same in every tool." },
      { title: "Implement", body: "Tags, consents, and QA in staging before production." },
      { title: "Connect", body: "Ads, CRM, and analytics sharing one conversion story." },
      { title: "Decide", body: "A weekly view: what to fund, fix, or stop." },
    ],
  },
  {
    slug: "reputation",
    name: "Reputation Management",
    short: "Reviews, mentions, and trust you can put on a page.",
    gel: "#2F5BFF",
    headline: "Trust is a ranking factor and a close rate.",
    intro:
      "We build review generation, response playbooks, and mention monitoring so your best work shows up where buyers check. Reputation is part of SEO, ads, and sales — we treat it that way.",
    outcomes: [
      "A steady flow of authentic reviews",
      "Faster, on-brand public replies",
      "Fewer surprise one-star spirals",
      "Proof blocks ready for ads and pages",
    ],
    includes: [
      "Review funnel and timing",
      "Google, industry, and marketplace profiles",
      "Response guidelines",
      "Alerting for new mentions",
      "Testimonial capture",
      "Trust page design support",
    ],
    process: [
      { title: "Snapshot", body: "Ratings, themes, and where you are invisible." },
      { title: "Ask well", body: "The right moment, channel, and copy to request a review." },
      { title: "Respond", body: "Public replies that de-escalate and still sell." },
      { title: "Showcase", body: "Pull the best proof onto pages and ads." },
    ],
  },
  {
    slug: "video",
    name: "Video Marketing",
    short: "Short-form and campaign film with a conversion job.",
    gel: "#FF3D8A",
    headline: "Motion that earns the click, then the lead.",
    intro:
      "We storyboard ads, explainers, and organic clips around hooks that stop the thumb. Catchlight video is built for media buying and organic social, not a once-a-year brand film that never runs.",
    outcomes: [
      "Hooks tested in paid social",
      "Explainer assets sales can send",
      "A repeatable shoot or remote kit",
      "Captions and cuts for every platform",
    ],
    includes: [
      "Concept and storyboard",
      "Ad variants and organic cuts",
      "On-site or remote direction",
      "Edit, caption, and package",
      "YouTube and landing embeds",
      "Creative reporting with media",
    ],
    process: [
      { title: "Hook", body: "The first two seconds are the brief." },
      { title: "Shoot", body: "Lean production that can be remade next month." },
      { title: "Cut", body: "Ratios, captions, and offers per channel." },
      { title: "Learn", body: "Hold rate and cost per result decide the next script." },
    ],
  },
  {
    slug: "influencer",
    name: "Influencer Marketing",
    short: "Creators who sound like your buyer, with contracts and tracking.",
    gel: "#4D73FF",
    headline: "Borrowed trust, measured like media.",
    intro:
      "We find creators whose audience matches your buyer, negotiate clear usage, and track codes, UTMs, and spark ads. Influencer is a channel, not a favor.",
    outcomes: [
      "A short list of creators who fit",
      "Briefs that still leave room for their voice",
      "Usage rights for paid amplification",
      "Attribution you can defend",
    ],
    includes: [
      "Creator research and outreach",
      "Contracts and usage windows",
      "Briefs and product seeding",
      "Whitelisting / spark ads",
      "Code and UTM tracking",
      "Post-campaign recap",
    ],
    process: [
      { title: "Cast", body: "Fit over follower count. Comments tell the truth." },
      { title: "Brief", body: "Offer, talking points, and what not to say." },
      { title: "Ship", body: "Content, rights, and paid boost in one calendar." },
      { title: "Count", body: "Leads and content assets, not just impressions." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function serviceSlugs() {
  return services.map((service) => service.slug);
}
