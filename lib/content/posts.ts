export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  category: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "message-match-is-the-cheapest-conversion-win",
    title: "Message match is the cheapest conversion win",
    excerpt:
      "If the ad promises a consult and the page talks about ‘digital transformation,’ you are paying a tax. Here is how Catchlight lines them up.",
    date: "2026-07-14",
    read: "6 min",
    category: "CRO",
    body: [
      "Buyers are not confused. Your funnel is. They clicked a specific promise: a local SEO audit, a same-week install, a price they can defend to a partner. The landing page that greets them with a stock skyline and three vague pillars has already lost.",
      "Message match means the headline, the first visual, and the form all continue the sentence the ad started. We write the ad and the page in the same sitting. If the keyword is ‘emergency dentist near me,’ the page is not a brand manifesto.",
      "Start with the query or the creative hook. Paste it at the top of the page brief. Then ask: what proof would make a skeptical person believe this is the same company? Reviews, a named clinician, a map, a time-to-callback. That is the fold.",
      "When we rebuild pages for Catchlight clients, conversion lifts often show up before any extra spend. The traffic was already there. It just landed in the dark.",
    ],
  },
  {
    slug: "stop-reporting-clicks-start-reporting-calendar",
    title: "Stop reporting clicks. Start reporting the calendar.",
    excerpt:
      "Marketing meetings go better when the metric is booked conversations. A simple model we use with every Signal and Spotlight retainer.",
    date: "2026-06-22",
    read: "7 min",
    category: "Lead gen",
    body: [
      "Clicks are a lighting check. Meetings are the scene. If your dashboard tops out at CPC, you are optimizing for a rehearsal.",
      "We instrument four events and insist they mean the same thing in ads, analytics, and CRM: submit, qualified, booked, showed. The names can change. The sequence cannot.",
      "Speed-to-lead is the unglamorous multiplier. A form that sits until morning is a creative problem disguised as operations. SMS and calendar routing belong in the media plan.",
      "Once the calendar is the scoreboard, budget conversations get calmer. You are no longer defending a channel. You are funding a path that already has names on it.",
    ],
  },
  {
    slug: "technical-seo-is-set-lighting",
    title: "Technical SEO is set lighting",
    excerpt:
      "You can write beautiful pages into a crawl trap. What we fix first on every Catchlight SEO engagement.",
    date: "2026-05-30",
    read: "8 min",
    category: "SEO",
    body: [
      "A catchlight only works if the lamp is actually on. Technical SEO is that lamp: indexation, canonicals, speed, and an architecture Google can walk.",
      "We still see sites with three URL versions of the same service, JavaScript that hides the offer, and internal links that never reach money pages. Publishing more blog posts on top of that is how you burn a year.",
      "The first two weeks of our SEO work are unglamorous: Search Console coverage, sitemap honesty, template-level titles, and schema that matches the page. Then content. Then links.",
      "If you only remember one thing: do not scale content until the templates can rank. Light the set, then put the talent on it.",
    ],
  },
  {
    slug: "creative-fatigue-has-a-date",
    title: "Creative fatigue has a date. Put it on the calendar.",
    excerpt:
      "Most accounts die of boredom, not of algorithm changes. How we schedule creative before CPA drifts.",
    date: "2026-04-18",
    read: "5 min",
    category: "Ads",
    body: [
      "Frequency is not a mystery. After a few impressions, your best hook is wallpaper. Waiting for CPA to spike is how you learn the lesson expensive.",
      "Catchlight media plans include a creative date: when the next three variants ship, who owns the shoot or the remote kit, and which metric kills a line.",
      "We test hooks before we test polish. A phone clip with a true sentence often beats a branded film that never names the offer.",
      "If your team cannot name the date the next ad ships, you do not have a creative system. You have a hope.",
    ],
  },
  {
    slug: "reviews-are-a-channel",
    title: "Reviews are a channel, not a nice-to-have",
    excerpt:
      "Star ratings change click-through in maps and ads. The operational loop we install for multi-location brands.",
    date: "2026-03-09",
    read: "6 min",
    category: "Reputation",
    body: [
      "People search, then they check if you look trustworthy. A 3.9 next to a 4.7 is a bid you cannot see in the ads UI.",
      "The loop is simple: identify the moment the customer is happiest, ask once, make it easy, reply in public the same day. Most companies skip the last two.",
      "We write reply banks that still sound like a person, and we put review themes back into landing pages. That is how reputation becomes SEO and CRO at once.",
      "If you run locations, assign an owner per shop. A shared inbox is how reviews go stale.",
    ],
  },
  {
    slug: "what-belongs-in-a-proposal",
    title: "What belongs in a marketing proposal (and what does not)",
    excerpt:
      "We ask for goals, constraints, and proof — not a novel. How to brief Catchlight so we can price honestly.",
    date: "2026-02-11",
    read: "4 min",
    category: "Studio",
    body: [
      "A useful proposal starts with the outcome: pipeline, appointments, or revenue, plus a time box. Channel lists without a number are shopping lists.",
      "Tell us what you already tried, what sales will not do, and which tools are locked. Constraints are not rude. They are the brief.",
      "We do not need your life story. We need access to ads, analytics, and one person who can approve copy. That is enough to start Spark or Signal.",
      "Use the Catchlight proposal form. It is the same questions we would ask on a call, minus the theater.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function postSlugs() {
  return posts.map((post) => post.slug);
}
