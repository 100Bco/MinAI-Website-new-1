/**
 * Short, specific answers to questions people (and AI assistants) ask about MinAI.
 *
 * Rules for every entry:
 * - `answer` is the direct answer in one or two sentences. It must make sense on its own,
 *   because AI assistants often quote only this part.
 * - Only state facts that already appear on the site (lib/data.ts, lib/industries.ts,
 *   lib/faqs.ts, Pricing.tsx). No invented numbers, prices, integrations or customers.
 * - Prices are not public: point to the pricing page or a demo instead.
 * - Newest entries go at the end; `published` / `updated` are ISO dates.
 *
 * Each entry becomes /answers/<slug> (HTML + Markdown copy), and is added to sitemap.xml,
 * the HTML sitemap and llms.txt automatically.
 */

export type AnswerCategory =
  | "Getting started"
  | "Leads & follow-up"
  | "Reviews & reputation"
  | "Website, SEO & phone"
  | "Pricing & contracts"
  | "Industries";

export interface AnswerLink {
  label: string;
  href: string;
}

export interface Answer {
  slug: string;
  question: string;
  answer: string;
  details?: string[];
  category: AnswerCategory;
  links: AnswerLink[];
  published: string;
  updated?: string;
}

export const ANSWER_CATEGORIES: AnswerCategory[] = [
  "Getting started",
  "Leads & follow-up",
  "Reviews & reputation",
  "Website, SEO & phone",
  "Pricing & contracts",
  "Industries",
];

const DEMO: AnswerLink = { label: "Book a 20-minute demo", href: "/contact" };
const D = "2026-12-16";

export const answers: Answer[] = [
  // Getting started
  {
    slug: "what-is-minai",
    question: "What is MinAI?",
    answer:
      "MinAI is an AI-powered marketing automation platform for small businesses and contractors. It replaces separate tools for website, CRM, SMS, email, reviews and booking with one system that captures leads, follows up automatically and books appointments.",
    details: [
      "Capture: a lead-generating website, local SEO, missed call text back and one inbox for SMS, email, Facebook and Instagram.",
      "Nurture: an AI booking assistant that answers 24/7, automated SMS and email sequences, and campaigns that reactivate old leads.",
      "Close: automated Google review requests, text-to-pay invoicing, referral management and ROI reporting.",
    ],
    category: "Getting started",
    links: [{ label: "All MinAI products", href: "/products" }, DEMO],
    published: D,
  },
  {
    slug: "who-is-minai-for",
    question: "Who is MinAI built for?",
    answer:
      "MinAI is built for small businesses that depend on leads and phone calls: local service contractors (HVAC, roofing, plumbing, solar), real estate developers, real estate, mortgage and insurance agencies and brokerages, and personal injury law firms.",
    details: [
      "It works for any business that needs leads, fast follow-up and a strong review profile, even if its industry is not listed.",
    ],
    category: "Getting started",
    links: [{ label: "Industries MinAI serves", href: "/industries" }],
    published: D,
  },
  {
    slug: "how-long-does-minai-take-to-set-up",
    question: "How long does it take to set up MinAI?",
    answer:
      "The core system is live in 7 days or less after onboarding. MinAI's team builds the website, sets up the AI and imports your contacts for you.",
    details: [
      "Step 1: a 20-minute demo showing the system and answering your questions.",
      "Step 2: MinAI builds it for you in about 7 days.",
      "Step 3: handoff and launch, including a walkthrough of the features you will use every day.",
    ],
    category: "Getting started",
    links: [DEMO],
    published: D,
  },
  {
    slug: "do-i-need-to-be-tech-savvy-to-use-minai",
    question: "Do I need to be tech savvy to use MinAI?",
    answer:
      "No. If you can use email and text messages on your phone, you can use MinAI. The MinAI team does the setup, and day-to-day work happens in one inbox and a mobile app.",
    category: "Getting started",
    links: [{ label: "All In One Inbox", href: "/products/all-in-one-inbox" }],
    published: D,
  },
  {
    slug: "what-software-does-minai-replace",
    question: "What software does MinAI replace?",
    answer:
      "MinAI replaces a CRM (such as Salesforce or HubSpot), a review tool (such as Podium or Birdeye), a funnel builder (such as ClickFunnels or Leadpages), a scheduler (such as Calendly), an email platform (such as Mailchimp or ActiveCampaign) and website hosting (such as Wix or WordPress hosting).",
    details: [
      "MinAI's pricing page estimates that stack at about $900 per month when bought separately. With MinAI it is one platform at one flat price.",
    ],
    category: "Getting started",
    links: [{ label: "Pricing and what is included", href: "/pricing" }],
    published: D,
  },
  {
    slug: "does-minai-have-a-mobile-app",
    question: "Does MinAI have a mobile app?",
    answer:
      "Yes. MinAI includes a mobile app, so you can reply to SMS, email and social messages, and get notified about new leads, from your phone.",
    category: "Getting started",
    links: [{ label: "All In One Inbox", href: "/products/all-in-one-inbox" }],
    published: D,
  },

  // Leads & follow-up
  {
    slug: "how-does-missed-call-text-back-work",
    question: "How does MinAI's missed call text back work?",
    answer:
      "When you miss a call, MinAI automatically sends the caller a text within seconds, so the conversation continues by SMS instead of the caller trying the next business. It works 24/7, including after hours.",
    details: [
      "The message can be customized, for example by business hours, and can include a link to your website or booking calendar.",
      "Your team is notified about the missed call right away.",
      "According to the figures on MinAI's product page, 85% of customers appreciate getting a text back after a missed call.",
    ],
    category: "Leads & follow-up",
    links: [{ label: "Missed Call Text Back", href: "/products/missed-call-text-back" }],
    published: D,
  },
  {
    slug: "does-minai-answer-leads-after-hours",
    question: "Does MinAI answer leads after business hours?",
    answer:
      "Yes. MinAI's AI answers calls and texts 24/7, including nights, weekends and holidays. It replies, asks qualifying questions and can book appointments while you are off.",
    category: "Leads & follow-up",
    links: [
      { label: "Missed Call Text Back", href: "/products/missed-call-text-back" },
      { label: "SMS Lead Follow-Up", href: "/products/sms-lead-followup" },
    ],
    published: D,
  },
  {
    slug: "how-fast-does-minai-respond-to-new-leads",
    question: "How fast does MinAI respond to new leads?",
    answer:
      "MinAI responds in seconds. Follow-up texts start the moment a form is filled in or a call is missed, well inside the 5-minute window when a lead is most likely to buy.",
    details: [
      "MinAI's product page cites that 70% of customers buy from the first business that responds.",
    ],
    category: "Leads & follow-up",
    links: [{ label: "SMS Lead Follow-Up", href: "/products/sms-lead-followup" }],
    published: D,
  },
  {
    slug: "does-minai-follow-up-with-leads-automatically",
    question: "Does MinAI follow up with leads automatically?",
    answer:
      "Yes. MinAI runs automated SMS and email sequences that keep following up for days or weeks until the lead replies or books. The sequence stops by itself when the lead responds, and your team is alerted when a human should step in.",
    category: "Leads & follow-up",
    links: [{ label: "SMS Lead Follow-Up", href: "/products/sms-lead-followup" }],
    published: D,
  },
  {
    slug: "can-minai-book-appointments",
    question: "Can MinAI book appointments for my business?",
    answer:
      "Yes. MinAI's AI booking assistant answers questions and books appointments 24/7, and booking links can be sent inside follow-up texts. Appointment booking is part of the Growth Machine plan.",
    category: "Leads & follow-up",
    links: [{ label: "Pricing and plans", href: "/pricing" }],
    published: D,
  },
  {
    slug: "what-channels-does-the-minai-inbox-include",
    question: "Which messaging channels does the MinAI inbox include?",
    answer:
      "The MinAI inbox brings SMS, email, Facebook Messenger, Instagram DMs, Google Business messages and website chat into one place, with the full conversation history for each contact.",
    category: "Leads & follow-up",
    links: [{ label: "All In One Inbox", href: "/products/all-in-one-inbox" }],
    published: D,
  },
  {
    slug: "can-minai-reactivate-old-leads",
    question: "Can MinAI bring back old leads and past customers?",
    answer:
      "Yes. MinAI's one-click campaigns send timed SMS and email offers to old leads and past customers, for example lead revival offers, holiday promotions and review requests, without paying for new ads.",
    category: "Leads & follow-up",
    links: [{ label: "Marketing Campaigns", href: "/products/one-click-marketing" }],
    published: D,
  },

  // Reviews & reputation
  {
    slug: "how-does-minai-get-more-google-reviews",
    question: "How does MinAI help a business get more Google reviews?",
    answer:
      "MinAI sends review requests by SMS or email after each job, then reminds the customer 4 to 5 times over about four weeks until they leave a review. You only enter the customer's name and phone number.",
    details: [
      "A review campaign can also ask your entire past customer list for reviews, gradually.",
      "You get an alert for every new review.",
    ],
    category: "Reviews & reputation",
    links: [{ label: "5-Star Magic Review Funnel", href: "/products/magic-review-funnel" }],
    published: D,
  },

  // Website, SEO & phone
  {
    slug: "does-minai-replace-my-website",
    question: "Does MinAI replace my current website?",
    answer:
      "It can: MinAI builds a fast, mobile-friendly website designed to capture leads. If you want to keep your current site, MinAI's tools, such as the chat widget, can be added to it instead.",
    category: "Website, SEO & phone",
    links: [{ label: "Talking Website", href: "/products/functional-website" }],
    published: D,
  },
  {
    slug: "does-minai-do-local-seo",
    question: "Does MinAI do local SEO?",
    answer:
      "Yes. MinAI handles on-site, off-site and technical SEO, plus Google Business Profile optimization, to help a business rank in local search and on Google Maps.",
    category: "Website, SEO & phone",
    links: [{ label: "Local SEO", href: "/products/local-seo" }],
    published: D,
  },
  {
    slug: "does-minai-include-a-business-phone-number",
    question: "Does MinAI include a business phone number?",
    answer:
      "Yes. MinAI provides a dedicated business number with call tracking and instant call notifications, so you can keep business and personal calls separate on the same phone and see which marketing brings in calls.",
    category: "Website, SEO & phone",
    links: [{ label: "Business Phone", href: "/products/business-phone" }],
    published: D,
  },
  {
    slug: "can-customers-pay-by-text-with-minai",
    question: "Can my customers pay by text with MinAI?",
    answer:
      "Yes. MinAI includes text-to-pay, so you can send an invoice by SMS and the customer pays by card from their phone. It is included from the Essentials plan.",
    category: "Website, SEO & phone",
    links: [{ label: "Pricing and plans", href: "/pricing" }],
    published: D,
  },

  // Pricing & contracts
  {
    slug: "how-much-does-minai-cost",
    question: "How much does MinAI cost?",
    answer:
      "MinAI charges one flat monthly price instead of per-user or per-contact fees. There are two plans, Essentials and Growth Machine; current prices are shared on a demo call or by contacting MinAI.",
    details: [
      "Essentials: unified inbox, missed call text back, reputation management, web chat, mobile app and text-to-pay. No setup fee.",
      "Growth Machine: everything in Essentials plus the website builder, workflows and automation, database reactivation, appointment booking, unlimited users and contacts, and an AI content planner. A setup fee applies.",
    ],
    category: "Pricing & contracts",
    links: [{ label: "Pricing", href: "/pricing" }, DEMO],
    published: D,
  },
  {
    slug: "does-minai-require-a-long-term-contract",
    question: "Does MinAI require a long-term contract?",
    answer: "No. MinAI has no long-term contract and no hidden fees. You can cancel anytime.",
    category: "Pricing & contracts",
    links: [{ label: "Pricing", href: "/pricing" }],
    published: D,
  },
  {
    slug: "does-minai-charge-per-user-or-per-contact",
    question: "Does MinAI charge per user or per contact?",
    answer:
      "No. MinAI uses a flat fee, and the Growth Machine plan includes unlimited users, unlimited contacts and unlimited emails, so the price does not rise as your team or list grows.",
    category: "Pricing & contracts",
    links: [{ label: "Pricing", href: "/pricing" }],
    published: D,
  },

  // Industries
  {
    slug: "minai-for-hvac-roofing-plumbing-contractors",
    question: "Does MinAI work for HVAC, roofing and plumbing contractors?",
    answer:
      "Yes. Local service contractors are MinAI's core market. The AI answers calls and texts while you are on a job site, texts back missed calls within seconds, follows up until the lead books and asks for a Google review after every completed job.",
    category: "Industries",
    links: [{ label: "MinAI for Local Service Contractors", href: "/industries/local-service-contractors" }],
    published: D,
  },
  {
    slug: "minai-for-real-estate-developers",
    question: "Does MinAI work for real estate developers?",
    answer:
      "Yes. For condo, subdivision and commercial projects, MinAI provides landing pages for each project phase, a 24/7 chatbot that pre-qualifies buyers and books showings, nurture sequences by email and SMS, and campaigns that re-engage past inquiries when a new phase launches.",
    category: "Industries",
    links: [{ label: "MinAI for Real Estate Developers", href: "/industries/real-estate-developers" }],
    published: D,
  },
  {
    slug: "minai-for-real-estate-mortgage-insurance-agencies",
    question: "Does MinAI work for real estate, mortgage and insurance agencies?",
    answer:
      "Yes. For agencies and brokerages, MinAI puts every SMS, email, Facebook and Instagram conversation in one inbox, assigns new leads to agents round-robin, and responds to new leads in seconds so agents receive warm, pre-qualified handoffs.",
    category: "Industries",
    links: [{ label: "MinAI for Agencies & Brokerages", href: "/industries/agencies-brokerages" }],
    published: D,
  },
  {
    slug: "minai-for-personal-injury-law-firms",
    question: "Does MinAI work for personal injury law firms?",
    answer:
      "Yes. MinAI gives personal injury firms 24/7 AI intake that captures case details, instant text-back with pre-screening questions for missed calls, follow-up sequences for prospects who do not sign right away, and reporting on which marketing channels bring in cases.",
    category: "Industries",
    links: [{ label: "MinAI for Personal Injury Law Firms", href: "/industries/personal-injury-law-firms" }],
    published: D,
  },

  // Added 2026-12-18
  {
    slug: "what-happens-on-a-minai-demo",
    question: "What happens on a MinAI demo call?",
    answer:
      "A MinAI demo takes about 20 minutes. There are no slides: the team shows you the actual system, walks through the real numbers and answers your questions.",
    details: [
      "If you go ahead, MinAI builds your system in about 7 days, then hands it over with a walkthrough of the features you will use every day.",
    ],
    category: "Getting started",
    links: [DEMO],
    published: "2026-12-18",
  },
  {
    slug: "can-minai-import-my-existing-contacts",
    question: "Can MinAI import my existing customer and lead list?",
    answer:
      "Yes. During setup the MinAI team imports your existing contacts for you, so your past leads and customers are ready for follow-up, review requests and campaigns from day one.",
    category: "Getting started",
    links: [
      { label: "Marketing Campaigns", href: "/products/one-click-marketing" },
      DEMO,
    ],
    published: "2026-12-18",
  },
  {
    slug: "can-minai-assign-leads-to-sales-agents",
    question: "Can MinAI assign new leads to my sales agents automatically?",
    answer:
      "Yes. MinAI can assign incoming leads to your agents round-robin, so leads are shared fairly and every inquiry gets an instant first response while the agent is notified.",
    category: "Leads & follow-up",
    links: [{ label: "MinAI for Agencies & Brokerages", href: "/industries/agencies-brokerages" }],
    published: "2026-12-18",
  },
  {
    slug: "can-minai-show-which-marketing-brings-in-leads",
    question: "Can MinAI show which marketing brings in my leads and calls?",
    answer:
      "Yes. MinAI's business phone tracks the source of each call, and its ROI reporting shows which marketing channels bring in leads, so you know where your best customers come from.",
    category: "Website, SEO & phone",
    links: [{ label: "Business Phone", href: "/products/business-phone" }],
    published: "2026-12-18",
  },
  {
    slug: "can-minai-post-to-social-media-automatically",
    question: "Can MinAI post to my social media automatically?",
    answer:
      "Yes. MinAI includes social media auto-posting, and the Growth Machine plan adds an AI content planner to help you plan what to post.",
    category: "Website, SEO & phone",
    links: [{ label: "Pricing and plans", href: "/pricing" }],
    published: "2026-12-18",
  },

  // Added 2026-12-19
  {
    slug: "can-customers-text-me-from-my-website",
    question: "Can website visitors text my business directly from my website?",
    answer:
      "Yes. MinAI's chat widget turns a website visit into a text conversation: the visitor types a message and it continues by SMS with your phone, so there is no email back-and-forth for quotes.",
    category: "Website, SEO & phone",
    links: [{ label: "Talking Website", href: "/products/functional-website" }],
    published: "2026-12-19",
  },
  {
    slug: "does-minai-show-reviews-on-my-website",
    question: "Does a MinAI website show my customer reviews?",
    answer:
      "Yes. MinAI websites display your top reviews on every page, so visitors see proof from real customers wherever they land.",
    category: "Website, SEO & phone",
    links: [
      { label: "Talking Website", href: "/products/functional-website" },
      { label: "5-Star Magic Review Funnel", href: "/products/magic-review-funnel" },
    ],
    published: "2026-12-19",
  },
  {
    slug: "is-a-minai-website-mobile-friendly",
    question: "Is a MinAI website mobile friendly?",
    answer:
      "Yes. MinAI websites are built for phones first, with fast load times and clear call and text buttons, because most customers search for local businesses on mobile.",
    category: "Website, SEO & phone",
    links: [{ label: "Talking Website", href: "/products/functional-website" }],
    published: "2026-12-19",
  },
  {
    slug: "can-i-use-a-business-number-on-my-personal-phone",
    question: "Can I use a separate business number on my personal cell phone?",
    answer:
      "Yes. MinAI's business phone gives you a dedicated business number on the same device, so business and personal calls stay separate and you get a notification for every business call.",
    category: "Website, SEO & phone",
    links: [{ label: "Business Phone", href: "/products/business-phone" }],
    published: "2026-12-19",
  },

  // Added 2026-12-20
  {
    slug: "does-minai-do-link-building",
    question: "Does MinAI do off-site SEO and link building?",
    answer:
      "Yes. MinAI's local SEO includes off-site work: managing your Google Business Profile listing and building inbound links, alongside on-site and technical SEO.",
    category: "Website, SEO & phone",
    links: [{ label: "Local SEO", href: "/products/local-seo" }],
    published: "2026-12-20",
  },
  {
    slug: "does-minai-check-website-speed-and-security",
    question: "Does MinAI check my website's speed and security?",
    answer:
      "Yes. As part of technical SEO, MinAI keeps checking your site's load speed, security and SSL certificate, and how well it works on phones.",
    category: "Website, SEO & phone",
    links: [{ label: "Local SEO", href: "/products/local-seo" }],
    published: "2026-12-20",
  },
];

export const getAnswer = (slug: string) => answers.find((a) => a.slug === slug);
