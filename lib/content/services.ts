export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  gel: string;
  featured?: boolean;
  headline: string;
  intro: string;
  whoFor: string[];
  outcomes: string[];
  includes: string[];
  process: { title: string; body: string }[];
  timeline: string;
  channels: string[];
  faqs: ServiceFaq[];
};

export const services: Service[] = [
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "The full mix: search, ads, social, and conversion on one plan.",
    gel: "#2B7DE9",
    featured: true,
    headline: "One plan for every channel that actually books work.",
    intro:
      "Digital marketing fails when SEO, ads, social, and the website each have a different story. Vireo runs them as one system: the same offer, the same proof, and one scoreboard: booked conversations. This is the umbrella engagement for teams that do not want five retainers.",
    whoFor: [
      "Founders who need a marketing lead, not a pile of freelancers",
      "Brands that already spend on ads but cannot explain the pipeline",
      "Teams entering a new market or rebuilding a messy channel mix",
    ],
    outcomes: [
      "A single monthly plan across search, paid, social, and the site",
      "Message match from ad to page to follow-up",
      "Reporting on leads and meetings, not vanity charts",
      "A named strategist who can cut a channel if it is not working",
    ],
    includes: [
      "Channel mix and 90-day roadmap",
      "SEO and content priorities",
      "Meta and Google ads oversight",
      "Social cadence on chosen platforms",
      "Landing page and form QA",
      "Monthly performance and next-step notes",
    ],
    process: [
      { title: "Audit", body: "Accounts, site, offer, and how sales actually follows up." },
      { title: "Mix", body: "We pick the two or three channels that can move this quarter." },
      { title: "Run", body: "One calendar for creative, publish, and spend." },
      { title: "Steer", body: "Budget and hours follow what books meetings." },
    ],
    timeline: "First plan in 10 business days. First qualified leads typically in 3-4 weeks once tracking is clean.",
    channels: ["SEO", "Google Ads", "Meta Ads", "Social", "CRO", "Email / WhatsApp"],
    faqs: [
      {
        q: "Is this one service or several?",
        a: "Digital marketing is the umbrella. We still staff SEO, ads, social, and conversion as one plan, scoped from your brief, not a fixed tier.",
      },
      {
        q: "Can we keep our in-house designer?",
        a: "Yes. We write briefs they can execute, or we produce creative when the team is thin.",
      },
    ],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    short: "Calendars, community, and posting that actually ships.",
    gel: "#E24A2B",
    featured: true,
    headline: "A social desk that posts, replies, and reports on time.",
    intro:
      "Management is the operations of social: calendars, approvals, publishing, inbox, and a weekly note. Vireo is not a 30-post factory. We run the channels your buyers already scroll, keep the voice consistent, and make sure comments and DMs do not sit overnight.",
    whoFor: [
      "Teams tired of last-minute posts and missed stories",
      "Brands that need a reliable inbox on Instagram, Facebook, or LinkedIn",
      "Founders who want a calendar they can approve on Monday",
    ],
    outcomes: [
      "A living content calendar with owners and dates",
      "Same-day replies on priority comments and DMs",
      "Consistent brand voice across chosen platforms",
      "A weekly snapshot: what shipped, what landed, what to cut",
    ],
    includes: [
      "Channel setup and bio / highlight cleanup",
      "Monthly calendar and caption drafts",
      "Scheduling and publishing",
      "Community management windows",
      "Story and reel packaging from assets you have",
      "Monthly performance notes",
    ],
    process: [
      { title: "Voice", body: "Who you speak to, what you refuse to sound like, and proof you can show." },
      { title: "Calendar", body: "Pillars, formats, and a board the team can actually run." },
      { title: "Publish", body: "Native posts, carousels, and clips with a weekly review." },
      { title: "Reply", body: "Inbox rules so curiosity becomes a lead, not a leftover comment." },
    ],
    timeline: "Calendar live in week one. Voice and inbox cadence settled by week three.",
    channels: ["Instagram", "Facebook", "LinkedIn", "TikTok", "YouTube Shorts"],
    faqs: [
      {
        q: "Do you create all the video from scratch?",
        a: "Management includes packaging assets you already have. Full shoots and ad-grade edits sit under Social Media Marketing.",
      },
      {
        q: "How many posts per week?",
        a: "Enough to stay present, typically 3-5 feed posts plus stories on the primary channel. Volume is not the KPI.",
      },
    ],
  },
  {
    slug: "meta-google-ads",
    name: "Meta & Google Ads",
    short: "Search, Performance Max, and paid social that pay for themselves.",
    gel: "#2B7DE9",
    featured: true,
    headline: "Buy attention with tracking finance can trust.",
    intro:
      "Paid media is wasted when creative, audience, and landing pages are treated as separate jobs. We run Google and Meta as one media plan: Search and Performance Max for intent, Meta for demand, with conversion tracking that matches the CRM, not a vanity pixel.",
    whoFor: [
      "Brands already spending and watching CPA drift",
      "New advertisers who need accounts built correctly the first time",
      "Teams that want weekly notes, not a login they never open",
    ],
    outcomes: [
      "Lower cost per qualified lead",
      "Creative that matches search and social intent",
      "Clean conversion tracking and offline import where it helps",
      "Budget shifted toward winners every week",
    ],
    includes: [
      "Account and tracking rebuild",
      "Google Search, Performance Max, and Demand Gen",
      "Meta Advantage+ and manual prospecting / retargeting",
      "Creative sprints and hook testing",
      "Landing page collaboration",
      "Weekly optimization notes",
    ],
    process: [
      { title: "Instrument", body: "Pixels, enhanced conversions, and CRM events before spend scales." },
      { title: "Structure", body: "Campaigns split by intent, not leftover naming from last year." },
      { title: "Test", body: "One variable at a time: hook, offer, audience, landing." },
      { title: "Scale", body: "Budget follows proven combinations, not hunches." },
    ],
    timeline: "Tracking and structure in week one. First optimization cycle by day 14. Scale decisions after a fair creative test.",
    channels: ["Google Search", "Performance Max", "Meta Ads", "YouTube", "LinkedIn (add-on)"],
    faqs: [
      {
        q: "Is ad spend included?",
        a: "No. The fee is strategy, creative, and management. Media is billed by Google and Meta to your accounts.",
      },
      {
        q: "What is a sensible starting budget?",
        a: "Enough to learn, typically the equivalent of several hundred dollars a day split by intent. We set a floor in the proposal so tests are not starved.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    short: "Campaigns, creative, and paid amplification, not just a calendar.",
    gel: "#E24A2B",
    featured: true,
    headline: "Social that sells, not a content treadmill.",
    intro:
      "Marketing is the campaign layer on top of management: offers, launches, creator collabs, and paid amplification of organic winners. Vireo builds a point of view, then puts budget behind the posts that already earned attention.",
    whoFor: [
      "Brands launching a product, location, or season",
      "Teams that post but never turn reach into leads",
      "Companies ready to boost winners instead of boosting everything",
    ],
    outcomes: [
      "Campaigns tied to a real offer and date",
      "Creative built for the platform, not a resized brochure",
      "Paid boost of organic winners",
      "UTM and code tracking you can defend",
    ],
    includes: [
      "Campaign strategy and offer design",
      "Creative direction and ad variants",
      "Organic + paid flighting",
      "Influencer or creator briefs when they fit",
      "Landing or WhatsApp conversion path",
      "Post-campaign recap",
    ],
    process: [
      { title: "Offer", body: "What the buyer gets, why now, and where they go after the tap." },
      { title: "Make", body: "Hooks, cuts, and captions per channel." },
      { title: "Flight", body: "Organic first, then paid on what holds." },
      { title: "Learn", body: "Hold rate and cost per result decide the next script." },
    ],
    timeline: "Campaign brief in week one. First flight in two weeks if assets exist; four if we are shooting.",
    channels: ["Instagram", "Facebook", "TikTok", "LinkedIn", "YouTube"],
    faqs: [
      {
        q: "How is this different from social media management?",
        a: "Management keeps the desk running. Marketing designs campaigns, offers, and paid amplification. Most growing brands need both.",
      },
      {
        q: "Do you work with creators?",
        a: "Yes, when the audience matches. We brief, track codes, and whitelist winning content. Follower count is not the brief.",
      },
    ],
  },
  {
    slug: "seo-local-seo",
    name: "SEO & Local SEO",
    short: "Technical, local, and content SEO that compounds.",
    gel: "#2B7DE9",
    featured: true,
    headline: "Rank for the searches that actually buy.",
    intro:
      "We treat SEO as a system: crawl health, page intent, and content that earns links. Vireo maps the queries your buyers use, including “near me” and city pages, then builds pages and authority until those queries become pipeline.",
    whoFor: [
      "Local and multi-location businesses that should own the map pack",
      "B2B teams whose buyers start on Google",
      "Sites that publish a lot and rank for nothing commercial",
    ],
    outcomes: [
      "Qualified organic traffic, not vanity rankings",
      "Technical debt cleared so pages can actually index",
      "Local pack visibility for shops, clinics, and multi-city brands",
      "Editorial calendar tied to commercial keywords",
    ],
    includes: [
      "Technical audit and crawl budget fixes",
      "Keyword and intent mapping",
      "On-page architecture and internal links",
      "Google Business Profile and local citations",
      "Content briefs and optimization",
      "Monthly ranking and conversion reporting",
    ],
    process: [
      { title: "Baseline", body: "Crawl, Search Console, analytics, and competitor gap in one scorecard." },
      { title: "Fix the pipes", body: "Indexation, speed, schema, and information architecture before more content." },
      { title: "Publish with intent", body: "Pages and articles mapped to funnel stages, not generic blogs." },
      { title: "Compound", body: "Links, refreshes, and internal linking on a monthly cadence." },
    ],
    timeline: "Technical fixes in the first 2-3 weeks. Content and local work compound over 3-6 months. We do not promise overnight rankings.",
    channels: ["Google Search", "Google Business Profile", "Maps", "Bing"],
    faqs: [
      {
        q: "Do you guarantee #1 rankings?",
        a: "No honest studio does. We guarantee the work: technical health, intent-mapped pages, and a reporting loop. Rankings follow the work and the market.",
      },
      {
        q: "Can you do only Google Business Profile?",
        a: "Yes. Local SEO can be scoped as GBP, reviews, and city pages without a full national content program.",
      },
    ],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    short: "Offers, funnels, and follow-up that fill the calendar.",
    gel: "#E24A2B",
    featured: true,
    headline: "Leads are a product. We design that product.",
    intro:
      "Lead gen fails when the offer is vague and the follow-up is slow. We build magnets, landing pages, qualification, and routing so sales talks to people who already understand the next step, including WhatsApp when that is the inbox the buyer actually uses.",
    whoFor: [
      "Sales teams drowning in unqualified form dumps",
      "Clinics, academies, and B2B firms that live on booked calls",
      "Brands whose ads work until someone has to call the lead back",
    ],
    outcomes: [
      "A clear offer people will trade an email, WhatsApp, or call for",
      "Funnels that qualify before they clog the CRM",
      "Speed-to-lead under five minutes",
      "Reporting on booked meetings, not form dumps",
    ],
    includes: [
      "Offer and magnet design",
      "Landing pages and thank-you flows",
      "Forms, chat, call tracking, and WhatsApp routing",
      "CRM and calendar handoff",
      "Nurture sequences for cold leads",
      "Lead scoring and feedback loops",
    ],
    process: [
      { title: "Offer", body: "What the buyer gets, why now, and what happens after they raise a hand." },
      { title: "Capture", body: "Pages, ads, and SEO all point at the same conversion event." },
      { title: "Qualify", body: "Questions, scoring, and routing that protect sales time." },
      { title: "Follow through", body: "Human + automated follow-up until the meeting is booked." },
    ],
    timeline: "Offer and capture path in two weeks. Routing and nurture in week three. Calendar volume is the scoreboard from month two.",
    channels: ["Landing pages", "WhatsApp", "CRM", "Paid + organic"],
    faqs: [
      {
        q: "Do you sell leads as a list?",
        a: "No. We build the system on your brand. You own the leads, the ads accounts, and the CRM.",
      },
      {
        q: "What if we only use WhatsApp?",
        a: "Then WhatsApp is the CRM. We still qualify, tag, and time the first reply. A spreadsheet of numbers is not a funnel.",
      },
    ],
  },
  {
    slug: "conversion-growth",
    name: "Conversion & Growth Marketing",
    short: "Pages, tests, and funnel math that raise the same traffic’s yield.",
    gel: "#2B7DE9",
    featured: true,
    headline: "Stop sending expensive traffic to a shrug.",
    intro:
      "Growth marketing is the discipline of making every visit worth more: headlines, proof, forms, speed, and experiments. We rebuild landing pages and run tests until the same ad and SEO budget produces more conversations.",
    whoFor: [
      "Teams paying for clicks that bounce",
      "Sites with traffic and a form nobody finishes",
      "Founders who want a test backlog, not a one-off redesign",
    ],
    outcomes: [
      "Higher conversion rate on key pages",
      "Forms that ask only what sales needs",
      "Message match from ad to page",
      "A test backlog, not a single redesign",
    ],
    includes: [
      "Funnel and heatmap review",
      "Landing page design and copy",
      "A/B tests on headlines, proof, and forms",
      "Checkout or booking UX",
      "Speed and mobile pass",
      "Experiment reporting",
    ],
    process: [
      { title: "Diagnose", body: "Where people hesitate: copy, trust, friction, or the offer itself." },
      { title: "Rebuild", body: "A page that matches the click, with proof above the fold." },
      { title: "Test", body: "Hypotheses, not opinions. One change, measured." },
      { title: "Roll out", body: "Winners become the site. Losers become notes." },
    ],
    timeline: "Diagnosis in week one. First rebuilt page in week two. Tests run as traffic allows. We will not fake significance.",
    channels: ["Landing pages", "Website", "CRO tools", "Analytics"],
    faqs: [
      {
        q: "Do you rebuild the whole website?",
        a: "Only if the templates are the problem. Most growth work starts with the money pages: home, service, and the page ads hit.",
      },
      {
        q: "What if we do not have enough traffic to test?",
        a: "Then we ship a stronger page from research and qualitative evidence, and test when volume arrives.",
      },
    ],
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    short: "Editorial that earns search, trust, and sales conversations.",
    gel: "#2B7DE9",
    headline: "Content with a job: rank, teach, and convert.",
    intro:
      "Vireo writes like a studio, not a content mill. Every piece has a keyword, a reader, and a next action, from comparison pages to field notes your sales team can send on WhatsApp.",
    whoFor: [
      "Companies that need pages that rank and still read like a person wrote them",
      "Sales teams who want assets they will actually forward",
      "Brands tired of blogs that rot after publish",
    ],
    outcomes: [
      "Pages that rank and still sound human",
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
    timeline: "Cluster map in week one. First commercial pages in weeks two and three. Cadence is monthly after that.",
    channels: ["Blog", "Service pages", "LinkedIn", "Email"],
    faqs: [
      {
        q: "How many articles per month?",
        a: "As many as we can make excellent. A typical cadence is two to four commercial pieces, not twelve thin posts.",
      },
    ],
  },
  {
    slug: "email-whatsapp",
    name: "Email & WhatsApp Marketing",
    short: "Lifecycle messages that feel personal at scale.",
    gel: "#E24A2B",
    headline: "The inbox you already own: email and WhatsApp.",
    intro:
      "We build welcome, nurture, abandoned, and revenue sequences with clean lists and honest consent. WhatsApp is often the real inbox. Automation should sound like a sharp account lead, not a drip of filler.",
    whoFor: [
      "Stores recovering abandoned carts and quotes",
      "B2B teams whose leads go cold after the form",
      "Brands ready to use WhatsApp Business the right way",
    ],
    outcomes: [
      "Welcome flows that set the offer in motion",
      "Nurture that answers objections before the call",
      "Recovered carts, quotes, and stalled deals",
      "List hygiene that protects deliverability",
    ],
    includes: [
      "ESP and WhatsApp Business architecture",
      "Welcome and lead nurture",
      "Broadcast strategy",
      "Behavioral automations",
      "Consent and opt-out that stay legal",
      "Creative and testing",
    ],
    process: [
      { title: "Audit", body: "List health, suppression, and which flows actually fire." },
      { title: "Map journeys", body: "New, warm, customer, and win-back, each with a job." },
      { title: "Write and wire", body: "Copy and triggers in the tools you already use." },
      { title: "Tune", body: "Open, reply, and booked-call quality, not vanity send volume." },
    ],
    timeline: "Audit in week one. First two flows live in week two. Broadcast calendar from month two.",
    channels: ["Email", "WhatsApp Business", "SMS"],
    faqs: [
      {
        q: "Is WhatsApp allowed for marketing?",
        a: "With consent and the official Business API, yes. We do not scrape numbers or run grey-route blasts.",
      },
    ],
  },
  {
    slug: "analytics-reporting",
    name: "Analytics & Reporting",
    short: "Measurement finance and marketing can both believe.",
    gel: "#5C6F68",
    headline: "If the numbers are wrong, every decision is theater.",
    intro:
      "We implement GA4, GTM, server-side where it helps, and CRM revenue views. Vireo reporting answers what to do next week, not what happened in a vanity dashboard.",
    whoFor: [
      "Teams arguing about whose number is right",
      "Advertisers whose pixels fire twice or not at all",
      "Founders who want one weekly view",
    ],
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
      "Looker-style or Looker Studio reporting",
      "UTM and campaign hygiene",
      "Quarterly measurement reviews",
    ],
    process: [
      { title: "Define", body: "Leads, MQLs, pipeline, and revenue, named the same in every tool." },
      { title: "Implement", body: "Tags, consents, and QA in staging before production." },
      { title: "Connect", body: "Ads, CRM, and analytics sharing one conversion story." },
      { title: "Decide", body: "A weekly view: what to fund, fix, or stop." },
    ],
    timeline: "Tracking plan in week one. Implementation and QA in weeks two and three. First trusted report the following Monday.",
    channels: ["GA4", "GTM", "Meta CAPI", "Google Ads", "Looker Studio"],
    faqs: [
      {
        q: "Do you replace our analyst?",
        a: "We prefer to sit beside them. If you have no analyst, we own the stack and the weekly note.",
      },
    ],
  },
  {
    slug: "reputation-reviews",
    name: "Reputation & Reviews",
    short: "Reviews, mentions, and trust you can put on a page.",
    gel: "#2B7DE9",
    headline: "Trust is a ranking factor and a close rate.",
    intro:
      "We build review generation, response playbooks, and mention monitoring so your best work shows up where buyers check. Reputation is part of SEO, ads, and sales. We treat it that way.",
    whoFor: [
      "Clinics, restaurants, and multi-location brands living in Maps",
      "Companies with a 3.9 next to a competitor’s 4.7",
      "Teams that never reply to reviews",
    ],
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
    timeline: "Playbook in week one. Ask-loop live in week two. Rating movement is a 60-90 day game.",
    channels: ["Google reviews", "Facebook", "Industry directories"],
    faqs: [
      {
        q: "Do you buy reviews?",
        a: "Never. Fake reviews are a policy and a brand risk. We ask real customers at the right moment.",
      },
    ],
  },
  {
    slug: "branding",
    name: "Branding",
    short: "Positioning, voice, and a visual system for campaigns.",
    gel: "#E24A2B",
    headline: "A brand people can recognize in a scroll.",
    intro:
      "Vireo branding is built for marketing, not a dusty PDF. Positioning, voice, and a visual kit that holds up in ads, landing pages, and sales decks.",
    whoFor: [
      "Teams whose ads and site look like two different companies",
      "Founders who cannot finish the sentence “we are the ones who…”",
      "In-house marketers who need a kit writers can actually use",
    ],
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
    timeline: "Workshop in week one. Messaging in week two. Visual kit by week four.",
    channels: ["Positioning", "Voice", "Visual system", "Campaign kit"],
    faqs: [
      {
        q: "Do you redesign logos from scratch?",
        a: "Only when the mark cannot survive an ad. Most work is positioning, voice, and a compact digital kit.",
      },
    ],
  },
  {
    slug: "video",
    name: "Video Marketing",
    short: "Short-form and campaign film with a conversion job.",
    gel: "#2B7DE9",
    headline: "Motion that earns the click, then the lead.",
    intro:
      "We storyboard ads, explainers, and organic clips around hooks that stop the thumb. Vireo video is built for media buying and organic social, not a once-a-year brand film that never runs.",
    whoFor: [
      "Advertisers whose static ads have peaked",
      "Teams that need explainers sales can send",
      "Brands ready to shoot once and cut many times",
    ],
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
    timeline: "Concept in week one. First cuts in two to three weeks if we are shooting.",
    channels: ["Meta", "TikTok", "YouTube", "Landing pages"],
    faqs: [
      {
        q: "Do you produce long brand films?",
        a: "We can, but we start with ads and organic clips that have a job. A film with no media plan is a souvenir.",
      },
    ],
  },
  {
    slug: "influencer",
    name: "Influencer Marketing",
    short: "Creators who sound like your buyer, with contracts and tracking.",
    gel: "#E24A2B",
    headline: "Borrowed trust, measured like media.",
    intro:
      "We find creators whose audience matches your buyer, negotiate clear usage, and track codes, UTMs, and spark ads. Influencer is a channel, not a favor.",
    whoFor: [
      "Brands that want creator trust without a messy inbox",
      "Teams ready to whitelist winning content as ads",
      "Products that need proof from a real person, not a brand account",
    ],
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
    timeline: "Shortlist in week one. First posts typically in weeks three to four, depending on creator calendars.",
    channels: ["Instagram", "TikTok", "YouTube", "Spark ads"],
    faqs: [
      {
        q: "Do you only work with mega-creators?",
        a: "No. Fit beats follower count. Comments and audience overlap matter more than a vanity number.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function serviceSlugs() {
  return services.map((service) => service.slug);
}

export function featuredServices() {
  return services.filter((service) => service.featured);
}
