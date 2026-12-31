/**
 * The home page's story (first draft, 31 Dec 2026), after the user's review
 * of boldtech.dev: every section answers one question a buyer has, in the
 * order they have it, and backs it with something real.
 *
 *   hero (data/home.ts `heroHub`)  What do you do?
 *   work                           Show me.
 *   services                       What exactly do you do?
 *   industries                     Is this for a business like mine?
 *   process                        How would we work together?
 *   stack                          Will it fit our systems?
 *   own                            Do you understand products?
 *   faq                            The questions left before a call.
 *
 * The rules this copy keeps (the user's): no testimonials, partner badges or
 * numbers — none exist, so none are invented. Client logos were shown under
 * the hero and removed by request (archived in local-backups/); if they
 * return, never beside the project they belong to (nuLyft Work names no
 * client).
 * Every line is drawn from copy already approved elsewhere on the site —
 * nuLyft Work (`products.ts`), the capability pages — and says where.
 * SkillWagon is nuLyft's own, so it sits in `own`, never among the client
 * projects in `work`. (AI & Workflow Automation was shown beside it and
 * removed by request — the offering is dropped.)
 *
 * The sections it replaced (About, Craft, Why, Shaping) are kept, with the
 * previous hero, at /home-previous.
 */
import type { Shot } from "./products";
import cortexPipeline from "../assets/images/cap-design/aster-feature-3.jpg";
import fleetMonitoring from "../assets/images/fleet/fleet-monitoring.webp";
import dealerStock from "../assets/images/cap-design/auto-feature-5.jpg";
import dealerReel from "../assets/images/cap-design/auto-phone-2.jpg";
import skillDashboard from "../assets/images/cap-design/skill-feature.jpg";

/* --- Selected work: the client projects ------------------------------------ */

export interface WorkItem {
  slug: string;
  name: string;
  category: string;
  /** Who it was for — a kind of business, never a name. */
  client: string;
  status?: string;
  summary: string;
  points: string[];
  frame: "browser" | "phone";
  shots: Shot[];
}

/** Screens, alt text and aspects are nuLyft Work's own (`products.ts`). */
export const work = {
  title: "Selected work",
  body: "Platforms we’ve designed and engineered for client businesses — shown with their real interfaces and sample data.",
  more: { label: "See all our work", href: "/studio" },
  items: [
    {
      slug: "cortex",
      name: "Cortex",
      category: "AI recruitment platform",
      client: "For a staffing business",
      summary:
        "One structured workflow from job requirement to candidate deployment, with AI helping recruiters understand every profile and make more informed screening decisions.",
      points: [
        "Job description analysis and skill extraction",
        "Resume parsing and profile summaries",
        "AI-assisted candidate evaluation",
      ],
      frame: "browser",
      shots: [
        {
          src: cortexPipeline,
          alt: "A UI-UX Designer requirement with its hiring pipeline by stage, requirement details, and a candidate list with a role-fit check for each candidate",
          aspect: "2100 / 1510",
        },
      ],
    },
    {
      slug: "nxtdealer",
      name: "NxtDealer",
      category: "AI-powered dealer commerce",
      client: "For a two-wheeler dealer business",
      summary:
        "Inventory management, AI-powered promotional content and dealer-to-dealer discovery, brought together in one connected platform.",
      points: [
        "Structured vehicle inventory",
        "AI posts and reels from vehicle photos",
        "A dealer marketplace with WhatsApp and phone contact",
      ],
      frame: "phone",
      shots: [
        {
          src: dealerStock,
          alt: "The stock and reels screen: stock metrics, then each vehicle with mark-as-sold, generate-ad and marketplace-visibility controls",
        },
        {
          src: dealerReel,
          alt: "A generated reel in the Classic template, previewed above the vehicle's price and details",
        },
      ],
    },
    {
      slug: "fleet-management",
      name: "Fleet Management",
      category: "Fleet management & telematics",
      client: "For a fleet and vehicle operations business",
      status: "In validation",
      summary:
        "Connected vehicle data turned into operational visibility: where each vehicle is, what it is reporting, and what needs attention.",
      points: [
        "Vehicle location and GPS coordinates",
        "Ignition, speed and event monitoring",
        "Teltonika device integration",
      ],
      frame: "browser",
      shots: [
        {
          src: fleetMonitoring,
          alt: "Fleet console: connected vehicles grouped by fleet with their last report time, speed and ignition; the vehicles on a schematic map; a towing alert; and one vehicle's panel with its location, speed and device status",
          aspect: "1600 / 1000",
        },
      ],
    },
  ] as WorkItem[],
};

/* --- What we do ------------------------------------------------------------ */

/** Each capability's line is its page's hero; the list is what that page
 *  shows — Product Design's six-step approach, Product Engineering's service
 *  tags, AI & Automation's four areas. */
export const services = {
  title: "What we do",
  body: "Whether you’re building a new product, improving existing systems, or exploring AI, we bring design and engineering together around your business needs.",
  /* One structure for all three, by request: a short line (each ~62
     characters, two lines in a column) and exactly four short chips.
     Lines condensed from each page's hero; chips from what that page
     shows — Product Design's approach steps, Product Engineering's
     services, AI & Automation's four areas. */
  items: [
    {
      name: "Product Design",
      art: "design",
      window: "Home screen · Design",
      body: "Digital products designed around business goals and user needs.",
      list: ["User journeys", "Product structure", "Design systems", "Interface design"],
      link: { label: "Explore Product Design", href: "/product-design" },
    },
    {
      name: "Product Engineering",
      art: "engineering",
      window: "System architecture",
      body: "Products taken from design through development and delivery.",
      list: ["SaaS platforms", "Web & mobile apps", "Custom solutions", "APIs & integrations"],
      link: { label: "Explore Product Engineering", href: "/product-engineering" },
    },
    {
      name: "AI & Automation",
      art: "automation",
      window: "Workflow",
      body: "AI agents and intelligent workflows that simplify complex tasks.",
      list: ["AI agents", "Workflow automation", "Data extraction", "Voice & chat AI"],
      link: { label: "Explore AI & Automation", href: "/ai-automation" },
    },
  ],
};

/* --- Industries ------------------------------------------------------------ */

/** Only industries a real platform was built for — each names that work and
 *  links it. `art` picks the picture: a fragment of that platform's own
 *  interface (see `HomeIndustries`). */
export const industries = {
  title: "Industries we’ve built for",
  body: "Each of these comes from a platform we’ve designed and built.",
  items: [
    { name: "Recruitment & HR", art: "recruitment", window: "Candidates", work: "AI recruitment platform", project: "Cortex", slug: "cortex" },
    { name: "Automotive retail", art: "automotive", window: "Stock & reels", work: "AI-powered dealer commerce", project: "NxtDealer", slug: "nxtdealer" },
    { name: "Fleet & logistics", art: "fleet", window: "Monitoring", work: "Vehicle telematics", project: "Fleet Management", slug: "fleet-management" },
    { name: "Education & learning", art: "education", window: "Dashboard", work: "Learning platform", project: "SkillWagon", slug: "skillwagon" },
  ],
};

/* --- How we work ----------------------------------------------------------- */

/** Product Engineering's five steps (`capProductEngineering.ts` process),
 *  word for word. */
export const process = {
  title: "How we work",
  body: "One process from the first conversation to launch — and on after it, as your product and business grow.",
  steps: [
    { title: "Understand & unblock", body: "We explore your business, users, existing systems, and technical challenges to identify what's working, what's holding you back, and what needs solving first." },
    { title: "Define & design", body: "We translate business needs into clear requirements, define the right scope, and shape product experiences and technical architecture around your goals." },
    { title: "Build & integrate", body: "We engineer the application, APIs, data systems, integrations, and AI capabilities, connecting every component into a cohesive product built for real-world use." },
    { title: "Test & refine", body: "We validate functionality, security, performance, and critical workflows, uncovering weaknesses early and refining the product to deliver reliable, consistent experiences." },
    { title: "Launch & evolve", body: "We deploy the product, monitor real-world performance, address emerging issues, and continuously improve its capabilities as user needs and business priorities evolve." },
  ],
};

/* --- What we build with ---------------------------------------------------- */

/** The AI & Automation page's technology groups (`capAi.ts` technology) —
 *  the component reads them from there, so the two cannot drift. */
export const stack = {
  title: "What we build with",
  body: "We bring together the best in AI, automation, integrations, and modern infrastructure to build solutions that work for your business.",
  /** The line beside the nuLyft mark, at the head of the spine. */
  spine: "Every layer, connected into one solution",
  /** The groups as layers of one product, top (where people work) to
   *  bottom (the foundation). `group` is the title in capAi's
   *  technology.groups; `role` is what the layer does for the product. */
  layers: [
    { group: "Business apps", role: "Where your teams already work" },
    { group: "Voice & media", role: "How customers reach you" },
    { group: "Automation", role: "Workflows that run themselves" },
    { group: "Agents & retrieval", role: "AI that works with your knowledge" },
    { group: "AI models", role: "The intelligence underneath" },
    { group: "Data & infrastructure", role: "Where it all runs and is stored" },
  ],
};

/* --- Built by nuLyft ------------------------------------------------------- */

/** nuLyft's own — never client work. Copy from their nuLyft Work entries. */
export const own = {
  title: "Built by nuLyft",
  body: "Alongside client work, we design and build products of our own.",
  product: {
    slug: "skillwagon",
    name: "SkillWagon",
    category: "Learning platform · nuLyft Origin",
    body: "A learning platform for structured skill development, bringing courses, learning materials, quizzes, and progress into one dedicated place.",
    link: { label: "See SkillWagon", href: "/work/skillwagon" },
    shot: {
      src: skillDashboard,
      alt: "A learner's SkillWagon dashboard: total learning time, exams taken, achievement score and points earned, the course in progress with its module and a continue-learning button, then weekly learning activity and progress by course",
      crop: { x: 412, y: 0, w: 2671, h: 1270 },
    } as Shot,
  },
};

/* --- FAQ (draft — every answer for the user to confirm) -------------------- */

/** Answers say only what the site already says. */
export const faq = {
  title: "Questions before we talk",
  items: [
    {
      q: "What does nuLyft do?",
      a: "We combine product design, software engineering, and AI-powered automation to turn complex business requirements into practical digital solutions — from the first design through development and delivery.",
    },
    {
      q: "What kinds of projects do you take on?",
      a: "New products, improvements to existing systems, and AI and automation. That includes SaaS platforms, web and mobile applications, business applications, system integrations, and AI agents and workflows.",
    },
    {
      q: "Can you work with the systems we already have?",
      a: "Yes. Much of our work is connecting the systems teams already rely on — through integrations and APIs — and bringing AI into existing applications and workflows rather than replacing them.",
    },
    {
      q: "How does a project start?",
      a: "With a conversation. We explore your business, users, existing systems, and challenges to understand what needs solving first, then define the right scope before anything is built.",
    },
    {
      q: "What happens after launch?",
      a: "We monitor real-world performance, address issues as they emerge, and keep improving the product as user needs and business priorities evolve.",
    },
    {
      q: "Do you only build for clients?",
      a: "No. We also design and build products of our own, such as SkillWagon, our learning platform, part of the nuLyft Origin ecosystem.",
    },
  ],
};
