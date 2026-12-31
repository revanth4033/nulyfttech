/**
 * nuLyft Work — Selected Work (`/work`, published on work.nulyfttech.com).
 * Rendered by `components/showcase/*`, switched by `scripts/showcase.ts`.
 *
 * The first three entries are client projects: platforms nuLyft designed and
 * engineered for client businesses. They are presented as delivered work, not
 * as nuLyft's own products, and never name the client — no client names,
 * logos, testimonials or confidential details. The fourth, SkillWagon, is a
 * platform nuLyft built for itself, within the nuLyft Origin ecosystem; it
 * carries `relationship: "internal"`. The fifth is an upcoming offering of
 * nuLyft's own and carries `availability: "coming-soon"`.
 *
 * Copy comes from `docs/product_content.md` (Content Master v2.1); keep the
 * two in step. Each project tells its story as an ordered list of blocks,
 * and the block kinds are deliberately project-shaped rather than one
 * case-study template: Cortex leads with its screens and the custom AI Skills
 * diagram, Fleet Management with its monitoring screen and the
 * vehicle-to-platform system, NxtDealer with its two AI stories, SkillWagon
 * with nuLyft Origin and the learner's path through it. No block carries an
 * eyebrow label — headings say what the section is.
 *
 * To add an entry, append it to `products`; its route, selector item,
 * metadata and subdomain path all follow from it — the subdomain rewrite in
 * `vercel.json` lists the slugs and needs the new one too.
 */
import type { ImageMetadata } from "astro";

import cortexRanked from "../assets/images/cap-design/aster-feature.jpg";
import cortexPipeline from "../assets/images/cap-design/aster-feature-3.jpg";
import dealerStock from "../assets/images/cap-design/auto-feature-5.jpg";
import dealerBrand from "../assets/images/cap-design/auto-phone-3.jpg";
import dealerTemplates from "../assets/images/cap-design/auto-feature-4.jpg";
import dealerReel from "../assets/images/cap-design/auto-phone-2.jpg";
import dealerMarketplace from "../assets/images/cap-design/auto-feature.jpg";
// Fleet Management: captured from the platform's own prototype (sample data),
// 1600 x 1000 at 1.5x, application only. See docs/product_content.md.
import fleetMonitoring from "../assets/images/fleet/fleet-monitoring.webp";
import fleetDevices from "../assets/images/fleet/fleet-devices.webp";
import fleetPackets from "../assets/images/fleet/fleet-packets.webp";
import fleetAlerts from "../assets/images/fleet/fleet-alerts.webp";
// SkillWagon: its interface designs, shared with the Product Design page's
// SkillWagon project (cap-design/skill-*) and the LMS case study (case-lms/).
import skillDashboard from "../assets/images/cap-design/skill-feature.jpg";
import skillPreview from "../assets/images/cap-design/skill-feature-2.jpg";
import skillPlayer from "../assets/images/cap-design/skill-feature-3.jpg";
import skillAnalytics from "../assets/images/cap-design/skill-feature-4.jpg";
import skillQuiz from "../assets/images/cap-design/skill-feature-5.jpg";
import skillBuilder from "../assets/images/cap-design/skill-hero.jpg";
import skillCourses from "../assets/images/case-lms/showcase-courses.jpg";
import skillEnrolments from "../assets/images/case-lms/showcase-enrollments.jpg";

/** The public home of the showcase. Canonical URLs point here. */
export const WORK_ORIGIN = "https://work.nulyfttech.com";
/** Where the showcase's links to the rest of the site go when it is served there. */
export const MAIN_ORIGIN = "https://nulyfttech.com";

/** Real interface screens only — never a mock-up made for this page. */
export interface Shot {
  src: ImageMetadata;
  alt: string;
  /** Optional: a screen that a step's own title and text already explain. */
  caption?: string;
  /**
   * The frame's width / height, for a browser screen. The exports run past
   * what matters, so each is cropped from the top to its own content rather
   * than to one ratio for every screen.
   */
  aspect?: string;
  /**
   * A region of the export, in its own pixels, for a screen that carries
   * something that does not belong in the picture — a placeholder sidebar,
   * or the browser frame and plate baked into a case-study export. Sets the
   * frame's aspect itself, so `aspect` is not needed with it.
   */
  crop?: { x: number; y: number; w: number; h: number };
}

export interface Capability {
  title: string;
  body: string;
}

/** Line glyphs for the diagrams; drawn in `components/showcase/glyphs.ts`. */
export type Glyph =
  | "vehicle"
  | "device"
  | "data"
  | "platform"
  | "review"
  | "location"
  | "ignition"
  | "speed"
  | "coordinates"
  | "events";

/** A section heading with an optional second line under it. */
interface Heading {
  id?: string;
  title: string;
  /** A short line under the title, in the accent ink — not an eyebrow. */
  lead?: string;
}

export type Block =
  /** One wide interface screen, straight after the intro (Cortex). */
  | { kind: "screen"; id?: string; shot: Shot; note: string }
  /**
   * Running text under a heading. `split` sets the heading beside the text;
   * `statement` sets one closing thought larger. `emphasis` is the
   * paragraph that turns from the problem to what was built.
   */
  | (Heading & {
      kind: "story";
      layout: "split" | "stack" | "statement";
      body: string[];
      emphasis?: string;
    })
  /**
   * What the platform does, beside the real screens that show it — numbered
   * items (Cortex) or a list of record details as chips (NxtDealer).
   */
  | (Heading & {
      kind: "features";
      intro: string[];
      items?: Capability[];
      chips?: string[];
      after?: string[];
      frame: "browser" | "phone";
      shots: Shot[];
      /** Screens on the left. */
      reverse?: boolean;
    })
  /** A workflow drawn as connected nodes; `ai` marks the AI-assisted steps. */
  | (Heading & {
      kind: "workflow";
      /** Names the list for assistive tech; it is not shown. */
      label: string;
      steps: string[];
      icons?: Glyph[];
      ai?: number[];
      body: string[];
      /** A development status set apart under the workflow. */
      status?: { title: string; chip: string; body: string };
    })
  /** Cortex: job-requirement skills and recruiter-defined AI Skills, together. */
  | (Heading & {
      kind: "skills";
      body: string[];
      diagram: {
        requirement: { title: string; note: string; items: string[] };
        custom: { title: string; note: string; items: string[] };
        result: { title: string; body: string };
        caption: string;
      };
      after: string[];
    })
  /** Fleet Management: vehicle, device and platform as one connected system,
      with the screen that lists each vehicle beside its device. */
  | (Heading & {
      kind: "system";
      body: string[];
      parts: { icon: Glyph; title: string; body: string; tag?: string }[];
      shot?: Shot;
    })
  /** Fleet Management: what the connected devices report. */
  | (Heading & {
      kind: "signals";
      body: string[];
      items: { icon: Glyph; title: string; body: string }[];
      note: string;
      /** The screens where those signals arrive and are reviewed, full width. */
      shots?: Shot[];
    })
  /** NxtDealer: from vehicle photos to a promotional post or reel. */
  | (Heading & {
      kind: "promo";
      body: string[];
      stepsIntro: string;
      steps: string[];
      after: string[];
      shots: [Shot, Shot];
    })
  /** NxtDealer: demand at one dealer, stock at another, one recommendation. */
  | (Heading & {
      kind: "match";
      body: string[];
      dealers: [MatchDealer, MatchDealer];
      link: string;
      outcome: string;
      after: string[];
    })
  /** NxtDealer: the dealer journey beside the marketplace screen. */
  | (Heading & {
      kind: "journey";
      label: string;
      steps: string[];
      ai?: number[];
      body: string[];
      shot: Shot;
    })
  /** SkillWagon: the nuLyft Origin journey, with the stage this platform
      serves marked. Only the stage names are shown; nothing is said about
      the stages SkillWagon does not serve. */
  | (Heading & {
      kind: "origin";
      body: string[];
      /** Names the list for assistive tech; it is not shown. */
      label: string;
      stages: string[];
      active: number;
      /** Under the active stage: what serves it. */
      activeNote: string;
      after: string[];
    })
  /**
   * SkillWagon: steps that each carry their own screen. `rows` alternates
   * screen and copy down the page (the learner's path); `grid` sets them two
   * by two, the copy under each screen (what sits behind the courses).
   */
  | (Heading & {
      kind: "path";
      layout: "rows" | "grid";
      label: string;
      intro?: string[];
      steps: { title: string; body: string; shot: Shot }[];
      after?: string[];
    })
  /* --- the coming-soon offering --- */
  | {
      kind: "capabilities";
      id?: string;
      label: string;
      items: Capability[];
      /** Cards across on desktop; two by default. */
      columns?: 2 | 3;
    }
  /** An offering still in the works: what is coming, beside the connected
      picture, with the enquiry button. */
  | {
      kind: "announcement";
      id?: string;
      status: string;
      title: string;
      body: string[];
      visual: { hub: string; nodes: [string, string, string] };
    };

export interface MatchDealer {
  name: string;
  rows: { label: string; value: string }[];
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** The selector's own label, where it differs from the page's. */
  nav?: { name?: string; category?: string; tag?: string };
  /**
   * Absent: a client project — "Discuss a similar project" and its own
   * closing section. `coming-soon`: an upcoming offering of nuLyft's own —
   * "Talk to our team", its announcement, and no project closing.
   */
  availability?: "coming-soon";
  /**
   * `internal`: a platform nuLyft built for itself rather than for a client
   * (SkillWagon). Reads like a project, with "Talk to our team" in place of
   * "Discuss a similar project".
   */
  relationship?: "internal";
  /** Plain facts under the intro — what the entry is and whose it is. */
  facts?: { label: string; value: string }[];
  headline: string;
  intro: string[];
  /** A status chip beside the category ("In validation", "Coming soon"). */
  status?: string;
  secondary?: { label: string; target: string };
  blocks: Block[];
  /** A project's own closing section, with an optional second link. */
  closing?: { title: string; body: string; link?: { label: string; href: string } };
  seo: { title: string; description: string };
}

export const products: Product[] = [
  /* --- 01 Cortex ---------------------------------------------------------- */
  {
    slug: "cortex",
    name: "Cortex",
    category: "AI recruitment platform",
    headline: "Bringing intelligence and structure to the recruitment process.",
    intro: [
      "For a staffing business managing recruitment requirements across multiple client organisations, we designed and developed an AI-enabled platform that connects job requirements, candidate discovery, resume evaluation, and candidate deployment in one structured workflow.",
      "The platform brings recruitment operations together while using AI to help recruiters understand candidate profiles, evaluate relevant skills, and make more informed screening decisions.",
    ],
    secondary: { label: "See the AI capabilities", target: "cortex-ai" },
    blocks: [
      {
        kind: "screen",
        shot: {
          src: cortexRanked,
          alt: "Ranked candidates for a Senior Backend Engineer requirement: the skills drawn from the job description, a count of strong, moderate and weak fits, and each candidate's vector, AI and final scores with matched and missed skills",
          caption: "A job requirement's skills, matched against candidate profiles and ranked with AI-assisted scores.",
          aspect: "1904 / 1790",
        },
        note: "Platform screens, shown with sample data.",
      },
      {
        kind: "story",
        layout: "split",
        title: "The recruitment process needed a connected workflow",
        body: [
          "Recruitment teams handle several activities simultaneously. They receive job descriptions, understand technical and domain requirements, source candidates, review resumes, evaluate qualifications, coordinate interviews, and manage candidate deployment.",
          "When these activities are disconnected, maintaining context across requirements and candidate profiles becomes difficult.",
        ],
        emphasis:
          "We approached this by bringing the recruitment lifecycle into a unified platform, with AI supporting the stages where understanding and evaluating candidate information matters most.",
      },
      {
        kind: "features",
        title: "One requirement. A clearer candidate evaluation process.",
        intro: [
          "The platform converts incoming job requirements into structured information that recruiters can use throughout the recruitment process.",
        ],
        items: [
          { title: "Understand job requirements", body: "Analyse job descriptions and extract relevant skills and qualifications." },
          { title: "Organise candidate information", body: "Parse resumes and structure candidate profile details." },
          { title: "Build candidate context", body: "Generate profile summaries to make relevant experience and expertise easier to review." },
          { title: "Evaluate candidate fit", body: "Use AI-assisted candidate scoring against the requirements." },
          { title: "Manage recruitment operations", body: "Connect candidate screening, evaluation, interviews, and deployment within the platform." },
        ],
        frame: "browser",
        shots: [
          {
            src: cortexPipeline,
            alt: "A UI-UX Designer requirement with its hiring pipeline by stage, requirement details, and a candidate list with a role-fit check for each candidate",
            caption: "A requirement's hiring pipeline, with a role-fit check for every candidate.",
            aspect: "2100 / 1510",
          },
        ],
      },
      {
        kind: "skills",
        id: "cortex-ai",
        title: "Beyond standard skill matching",
        lead: "Giving recruiters control over what the AI looks for.",
        body: [
          "Different recruitment requirements demand different kinds of expertise. A standard skill list may not always capture specialised application knowledge, technical tools, or domain-specific experience.",
          "We implemented a custom AI Skills capability that allows recruiters to define additional skills based on the expertise they need to identify.",
        ],
        diagram: {
          requirement: {
            title: "Job requirement",
            note: "Skills extracted from the job description",
            items: ["Python", "Django", "AWS", "Docker", "Kubernetes"],
          },
          custom: {
            title: "Custom AI Skills",
            note: "Defined by the recruiter",
            items: ["Specialised application knowledge", "Technical tools", "Domain-specific experience"],
          },
          result: {
            title: "AI-assisted evaluation",
            body: "Candidate profiles assessed against both sets of criteria",
          },
          caption: "Illustrative, using the sample requirement shown above.",
        },
        after: [
          "These skills can be used alongside job requirements to help evaluate candidate profiles against more specific criteria.",
          "This gives recruitment teams greater flexibility in how candidate expertise is assessed, rather than relying only on predefined skill categories.",
        ],
      },
      {
        kind: "workflow",
        title: "From job description to deployment",
        label: "The recruitment workflow",
        steps: [
          "Job requirement",
          "Skill extraction",
          "Candidate discovery",
          "Resume analysis",
          "AI-assisted evaluation",
          "Recruiter review",
          "Candidate deployment",
        ],
        ai: [1, 3, 4],
        body: [
          "Each stage contributes to a more structured recruitment process, with candidate information and evaluation context available within the same platform.",
        ],
      },
      {
        kind: "story",
        layout: "statement",
        title: "What this enables",
        body: [
          "Recruiters get a unified view of job requirements and candidate information, with AI-assisted tools supporting resume analysis, skill matching, and evaluation.",
          "The result is a platform built around the actual recruitment workflow, giving teams a more organised way to manage candidate discovery and hiring operations.",
        ],
      },
    ],
    closing: {
      title: "Building a smarter recruitment platform?",
      body: "We design and engineer recruitment solutions that connect complex hiring workflows with practical AI capabilities.",
    },
    seo: {
      title: "Cortex | AI Recruitment Platform | nuLyft",
      description:
        "An AI-enabled recruitment platform nuLyft designed and engineered for a staffing business: job description analysis, resume parsing, AI-assisted candidate evaluation and custom AI Skills.",
    },
  },

  /* --- 02 Fleet Management ------------------------------------------------ */
  {
    slug: "fleet-management",
    name: "Fleet Management",
    category: "Fleet management & telematics",
    headline: "Turning connected vehicle data into operational visibility.",
    intro: [
      "For a fleet and vehicle operations business, we designed and developed a fleet management platform that brings GPS and telematics data into one central interface.",
      "By integrating with connected vehicle devices, the platform enables operators to monitor vehicle locations, review operational status, and track events using the information reported by their installed hardware.",
    ],
    status: "In validation",
    secondary: { label: "See how it connects", target: "fleet-system" },
    blocks: [
      {
        kind: "screen",
        shot: {
          src: fleetMonitoring,
          alt: "Fleet console: connected vehicles grouped as Airport fleet, City rentals and Outstation, each with its last report time, speed and ignition and signal icons; the vehicles on a schematic map; a towing alert; and one vehicle's panel showing its location, coordinates, speed, heading, altitude, engine, GPS fix, GSM signal, battery voltages, model and plate number",
          caption: "Connected vehicles grouped by fleet, each with its latest speed and ignition state. The selected vehicle shows its location, coordinates, device readings and power.",
          aspect: "1600 / 1000",
        },
        note: "Screens from the platform's prototype, shown with sample data. The map is a schematic basemap in this build.",
      },
      {
        kind: "story",
        layout: "stack",
        title: "A vehicle is more than a location on a map",
        body: [
          "Fleet operators need to understand what is happening across their vehicles, not simply where each vehicle is located.",
          "Location, ignition status, speed, GPS coordinates, and device-supported events all contribute to understanding vehicle activity.",
        ],
        emphasis:
          "We built the platform around this information, connecting telematics data with a central interface where fleet administrators can monitor their vehicles and review incoming events.",
      },
      {
        kind: "system",
        id: "fleet-system",
        title: "Connecting vehicles, devices, and operations",
        body: [
          "The solution brings together the vehicle, its installed telematics device, incoming data, and the fleet monitoring interface.",
        ],
        parts: [
          {
            icon: "vehicle",
            title: "Vehicle connectivity",
            body: "Vehicles are equipped with GPS and telematics hardware that reports supported information to the platform.",
          },
          {
            icon: "device",
            title: "Telematics integration",
            body: "The platform integrates with supported devices, including Teltonika hardware, to receive vehicle-related data.",
            tag: "Teltonika supported",
          },
          {
            icon: "platform",
            title: "Centralised monitoring",
            body: "Incoming information is organised into a fleet interface, giving operators visibility into connected vehicles and their reported status.",
          },
        ],
        shot: {
          src: fleetDevices,
          alt: "Asset details table listing sixteen vehicles with each one's device IMEI, group, server and position times, latitude and longitude, altitude, heading, speed, status (moving, idle, parked or offline) and connection (GPS and GSM, or no connection)",
          caption: "Every vehicle beside its telematics device (IMEI), with the last position, heading, speed, status and connection that device reported.",
          aspect: "1600 / 1000",
        },
      },
      {
        kind: "signals",
        title: "From device signals to fleet visibility",
        body: ["The platform brings several types of vehicle information into one place."],
        items: [
          { icon: "location", title: "Live vehicle location", body: "View the location of connected vehicles." },
          { icon: "ignition", title: "Ignition status", body: "Monitor the ignition information reported by the device." },
          { icon: "speed", title: "Speed monitoring", body: "Review vehicle speed data." },
          { icon: "coordinates", title: "GPS coordinates", body: "Access latitude and longitude information." },
          { icon: "events", title: "Event monitoring", body: "Allow administrators to configure events and view the events reported by connected vehicles." },
        ],
        note: "The available information depends on the capabilities and configuration of each connected telematics device.",
        shots: [
          {
            src: fleetPackets,
            alt: "One vehicle's history for the day: a timeline of trips, parked and idle stops with engine state, and a zone-entry event, the route drawn on the map, and a table of the packets its device sent, each with fix and server time, speed, heading, altitude, ignition, GPS satellites, GSM level, battery voltage and position",
            caption: "One vehicle's day: trips, stops and events on a timeline, beside the raw packets its device sent. Trips, reports and events are calculated from these.",
            aspect: "1600 / 1000",
          },
          {
            src: fleetAlerts,
            alt: "Notifications panel over the fleet console: a towing alert under Needs attention with Locate and Acknowledge actions, then alerts for overspeed, low vehicle battery, a vehicle going offline and vehicles entering a depot and an airport staging bay",
            caption: "Events reported by connected vehicles: towing, overspeed, low battery, going offline and entering a zone, with the one that needs attention first.",
            aspect: "1600 / 1000",
          },
        ],
      },
      {
        kind: "story",
        layout: "split",
        title: "Designed around real device data",
        body: [
          "A fleet monitoring platform is only as useful as the information it receives from connected hardware.",
          "Our implementation focuses on connecting device data with the application interface, so the information displayed reflects what the installed telematics devices actually support.",
        ],
        emphasis:
          "This creates a foundation for fleet operators to monitor connected vehicles through a centralised digital platform.",
      },
      {
        kind: "workflow",
        title: "From connected vehicles to informed operations",
        label: "The system workflow",
        steps: [
          "Vehicle",
          "Telematics device",
          "Incoming GPS & vehicle data",
          "Fleet management platform",
          "Vehicle monitoring & event review",
        ],
        icons: ["vehicle", "device", "data", "platform", "review"],
        body: [],
        status: {
          title: "Current development status",
          chip: "In validation",
          body: "The platform has been designed and developed, with device integration and telemetry behaviour undergoing validation.",
        },
      },
    ],
    closing: {
      title: "Building a connected fleet management solution?",
      body: "We help businesses turn device connectivity and operational data into practical digital platforms.",
    },
    seo: {
      title: "Fleet Management | Fleet & Telematics Platform | nuLyft",
      description:
        "A fleet management platform nuLyft designed and engineered for a fleet operations business: GPS and telematics integration, including Teltonika devices, live vehicle monitoring and event review.",
    },
  },

  /* --- 03 NxtDealer ------------------------------------------------------- */
  {
    slug: "nxtdealer",
    name: "NxtDealer",
    category: "AI-powered dealer commerce",
    headline: "Connecting vehicle inventory with smarter dealer opportunities.",
    intro: [
      "For a two-wheeler dealer business, we designed and developed a digital platform that brings inventory management, AI-powered promotional content, and dealer-to-dealer discovery into one connected experience.",
      "The platform helps dealers manage their vehicle stock, promote available inventory, discover potential sourcing opportunities, and connect directly with other dealers.",
    ],
    secondary: { label: "See the AI capabilities", target: "nxtdealer-ai" },
    blocks: [
      {
        kind: "story",
        layout: "split",
        title: "Dealer operations need more than inventory management",
        body: [
          "Managing a vehicle inventory is only one part of running a dealership.",
          "Dealers also need to present their available stock, create promotional content, identify vehicles that customers are looking for, and find other dealers who may have the inventory they need.",
        ],
        emphasis:
          "We developed NxtDealer to connect these activities, making inventory more visible and dealer-to-dealer discovery part of the same digital experience.",
      },
      {
        kind: "features",
        title: "Making every vehicle easier to manage and promote",
        lead: "A structured inventory experience",
        intro: ["Dealers can add and manage vehicle records with details such as:"],
        chips: [
          "Brand, model, and variant",
          "Kilometres and ownership information",
          "Vehicle photographs",
          "Inventory availability",
        ],
        after: [
          "The platform provides a structured way to maintain vehicle information and make available stock discoverable.",
        ],
        frame: "phone",
        reverse: true,
        shots: [
          {
            src: dealerStock,
            alt: "The stock and reels screen: stock metrics, then each vehicle with mark-as-sold, generate-ad and marketplace-visibility controls",
            caption: "Vehicle stock, with marketplace visibility for each vehicle.",
          },
          {
            src: dealerBrand,
            alt: "Adding a vehicle: the pick-a-brand step, with the details chosen so far shown as chips",
            caption: "Adding a vehicle, one detail at a time.",
          },
        ],
      },
      {
        kind: "promo",
        id: "nxtdealer-ai",
        title: "Turning vehicle photos into promotional content",
        lead: "AI-powered content creation for dealers.",
        body: [
          "Creating promotional material for every available vehicle can take time and effort.",
          "We integrated AI-assisted content generation that allows dealers to create promotional posts and reels directly from vehicle photographs.",
        ],
        stepsIntro: "The workflow includes:",
        steps: [
          "Select a vehicle from the inventory.",
          "Choose whether to create a post or reel.",
          "Select a visual template.",
          "Customise available music and voice options.",
          "Generate and preview the content.",
          "Refine and share the final promotion.",
        ],
        after: ["This makes promotional content creation part of the dealer's inventory workflow."],
        shots: [
          {
            src: dealerTemplates,
            alt: "The choose-template screen for a selected motorcycle, with Classic and Cinematic templates and an option to continue without a template",
            caption: "Choosing a template for the selected vehicle.",
          },
          {
            src: dealerReel,
            alt: "A generated reel in the Classic template, previewed above the vehicle's price and details",
            caption: "The generated reel, previewed with the vehicle's details.",
          },
        ],
      },
      {
        kind: "match",
        title: "Connecting dealer inventory with market opportunities",
        lead: "AI-assisted inventory recommendations.",
        body: [
          "A dealer may have strong demand for a particular vehicle model but limited stock. Somewhere else in the dealer network, another dealer may have that vehicle available.",
          "We developed an AI-assisted recommendation capability that considers dealer sales activity and available inventory to identify potential sourcing opportunities.",
        ],
        dealers: [
          {
            name: "Dealer A",
            rows: [
              { label: "Sales activity", value: "Strong demand for a model" },
              { label: "Available stock", value: "Limited" },
            ],
          },
          {
            name: "Dealer B",
            rows: [{ label: "Available stock", value: "The same model, available" }],
          },
        ],
        link: "AI recommendation",
        outcome: "A possible match, and a recommended connection between the two dealers.",
        after: [
          "For example, when one dealer shows demand for a particular model while another has available stock, the platform can identify a possible match and recommend a connection between the two.",
          "Instead of treating every dealership as an isolated inventory source, the platform helps surface opportunities across the dealer network.",
        ],
      },
      {
        kind: "journey",
        title: "From inventory to a dealer connection",
        label: "A connected dealer journey",
        steps: [
          "Add vehicle inventory",
          "Create AI promotional content",
          "Discover dealer inventory",
          "Receive potential AI recommendations",
          "Connect directly with dealers",
        ],
        ai: [1, 3],
        body: [
          "The marketplace also enables dealers to discover relevant vehicles and contact other dealers through WhatsApp or phone.",
        ],
        shot: {
          src: dealerMarketplace,
          alt: "The dealer marketplace: vehicles listed by other dealers, each with WhatsApp and contact buttons",
          caption: "The dealer marketplace, with WhatsApp and contact on every listing.",
        },
      },
      {
        kind: "story",
        layout: "statement",
        title: "Bringing dealer operations into one experience",
        body: [
          "NxtDealer combines inventory management, promotional content creation, and dealer discovery within a single platform.",
          "It connects the operational side of managing stock with the promotional and sourcing activities that help dealers work across a wider network.",
        ],
      },
    ],
    closing: {
      title: "Building a digital platform for your dealer network?",
      body: "We design and engineer business platforms that connect inventory, intelligent automation, and digital commerce workflows.",
    },
    seo: {
      title: "NxtDealer | AI-Powered Dealer Commerce Platform | nuLyft",
      description:
        "A two-wheeler dealer platform nuLyft designed and engineered: inventory management, AI-generated promotional posts and reels, a dealer marketplace and AI-assisted inventory recommendations.",
    },
  },

  /* --- 04 SkillWagon (built by nuLyft, nuLyft Origin) ---------------------
     Not a client project: nuLyft's own learning platform, the one behind the
     Learn stage of nuLyft Origin. Capabilities are only those its interface
     designs and the LMS case study (/work/lms-education-saas) establish. */
  {
    slug: "skillwagon",
    name: "SkillWagon",
    category: "Learning management system",
    nav: { category: "Learning platform · Built by nuLyft" },
    relationship: "internal",
    headline: "A learning platform built for meaningful skill development.",
    intro: [
      "Developed by nuLyft as part of the nuLyft Origin ecosystem, SkillWagon provides a digital learning experience designed to support structured skill development and continuous learning.",
      "It brings courses, learning materials, quizzes and progress into one dedicated platform, supporting the journey from acquiring knowledge towards practical application.",
    ],
    facts: [
      { label: "Platform", value: "SkillWagon" },
      { label: "Category", value: "Learning management system" },
      { label: "Relationship", value: "Built internally by nuLyft" },
      { label: "Ecosystem", value: "nuLyft Origin" },
    ],
    secondary: { label: "See the learner's path", target: "skillwagon-path" },
    blocks: [
      {
        kind: "screen",
        shot: {
          src: skillDashboard,
          alt: "A learner's SkillWagon dashboard: total learning time, exams taken, achievement score and points earned, the course in progress with its module and a continue-learning button, then weekly learning activity and progress by course",
          caption: "The learner's dashboard: the course in progress, the week's learning activity and progress across courses.",
          crop: { x: 412, y: 0, w: 2671, h: 1270 },
        },
        note: "SkillWagon interface designs, shown with sample data.",
      },
      {
        kind: "story",
        layout: "split",
        title: "Learning needed a place of its own",
        body: [
          "Learning rarely happens in one place. Courses, recorded lessons, notes and quizzes tend to sit in different tools, and progress across them is hard to see, for learners and for the people guiding them.",
          "Within nuLyft Origin, the Learn stage needed more than a library of content: a structured experience that takes a learner from choosing what to learn to showing what they have understood.",
        ],
        emphasis:
          "So we built SkillWagon, our own learning platform, designed and engineered by nuLyft to bring courses, learning materials, quizzes and progress together in one place.",
      },
      {
        kind: "origin",
        id: "skillwagon-origin",
        title: "Where SkillWagon fits in nuLyft Origin",
        lead: "The platform behind the Learn stage.",
        body: [
          "nuLyft Origin is a career development journey in six stages. SkillWagon supports Learn: the stage where knowledge is acquired, practised and checked.",
        ],
        label: "The nuLyft Origin journey",
        stages: ["Discover", "Assess", "Learn", "Build", "Prove", "Launch"],
        active: 2,
        activeNote: "SkillWagon",
        after: [
          "What a learner completes in SkillWagon is meant to carry forward, from acquiring knowledge in Learn towards applying it in the stages that follow.",
        ],
      },
      {
        kind: "path",
        id: "skillwagon-path",
        layout: "rows",
        title: "The learner's path through SkillWagon",
        label: "The learner's path",
        intro: [
          "Each step of the learning experience has its own screen, designed around what the learner needs at that point.",
        ],
        steps: [
          {
            title: "Choose what to learn",
            body: "A course page sets out what the learner will learn, the skills they will gain and the curriculum, module by module, before they enrol.",
            shot: {
              src: skillPreview,
              alt: "A course page for an advanced UI/UX designer course: its summary, rating and enrolments, what you'll learn, skills you'll gain, and a card with the price and what the course includes",
              caption: "A course page: what the learner will learn, the skills they will gain and what the course includes.",
              aspect: "2615 / 1400",
            },
          },
          {
            title: "Learn module by module",
            body: "The course player keeps every module and section in view beside the lesson, with the section's resources and questions alongside, and marks each section as it is completed.",
            shot: {
              src: skillPlayer,
              alt: "The course player: the course's modules and sections down the left with completed sections ticked, the lesson video, and the section's PDF resources, Q&A and comments below it",
              caption: "The course player: modules and sections beside the lesson, with resources and Q&A for each section.",
              aspect: "4096 / 2411",
            },
          },
          {
            title: "Check understanding",
            body: "Module-level quizzes let learners test what they have understood, with a question map that shows what is answered, unanswered and flagged.",
            shot: {
              src: skillQuiz,
              alt: "A quiz in progress: a multiple-choice question with one answer selected, a countdown timer, and a grid of twenty questions marked answered, flagged or still to do",
              caption: "A quiz in progress: the question, the time remaining and the state of every question.",
              aspect: "4096 / 2303",
            },
          },
        ],
        after: [
          "The dashboard brings it back together: the course in progress, learning activity, and where each course and exam stands.",
        ],
      },
      {
        kind: "path",
        layout: "grid",
        title: "Behind every course",
        lead: "Built for the people who create and guide learning.",
        label: "What sits behind the courses",
        intro: [
          "SkillWagon has separate experiences for students, mentors and administrators, on desktop and mobile. Behind the learner's screens, courses are built, published and followed through to completion.",
        ],
        steps: [
          {
            title: "Build a course module by module",
            body: "A curriculum is organised into modules and sections, each with its video, description, tags and resources.",
            shot: {
              src: skillBuilder,
              alt: "The course builder's curriculum tab: modules across the top, sections down the left, and the selected section's video, title, description, tags and resource upload",
              aspect: "4096 / 2304",
            },
          },
          {
            title: "Publish when it is ready",
            body: "Courses move from draft to published, and can be previewed, edited, unpublished, cloned or archived from one workspace.",
            shot: {
              src: skillCourses,
              alt: "The All courses screen in SkillWagon: course cards marked draft or published with edit, preview and publish actions, a menu to archive, clone or delete a course, and the same course seen from a student's point of view with its progress",
              crop: { x: 125, y: 166, w: 1209, h: 632 },
            },
          },
          {
            title: "Manage enrolments and access",
            body: "Administrators see who is enrolled in each course, review enrolment details and revoke access when needed.",
            shot: {
              src: skillEnrolments,
              alt: "The student enrolments tab of a course: enrolled students with their email, phone number, amount paid and source, a revoke action for each, and a picker for adding students",
              crop: { x: 125, y: 166, w: 1209, h: 632 },
            },
          },
          {
            title: "Follow how a course performs",
            body: "Course analytics show enrolments, completion, progress and quiz attempts, so the people running a course can see where learners need more support.",
            shot: {
              src: skillAnalytics,
              alt: "Course analytics for a React course: enrolments, active learners, completion rate, average progress and quiz attempts, course actions, an enrolment trend and the spread of learner progress",
              crop: { x: 286, y: 0, w: 1843, h: 1030 },
            },
          },
        ],
      },
      {
        kind: "story",
        layout: "statement",
        title: "Learning that leads somewhere",
        body: [
          "SkillWagon gives nuLyft Origin a dedicated platform for the Learn stage: a structured way to acquire knowledge, practise it and see progress, built by nuLyft.",
          "It is the same product thinking and engineering we bring to the platforms we build for clients, applied to a product of our own.",
        ],
      },
    ],
    closing: {
      title: "Planning a learning platform?",
      body: "We design and engineer learning experiences that bring courses, learners and progress together. The SkillWagon case study covers how its design came together.",
      link: { label: "Read the case study", href: "/work/lms-education-saas" },
    },
    seo: {
      title: "SkillWagon | Learning Management System | nuLyft",
      description:
        "SkillWagon is nuLyft's own learning platform, part of the nuLyft Origin ecosystem: course pages, a module-by-module course player, quizzes and learner progress, with course building, enrolments and analytics behind them.",
    },
  },

  /* --- 05 AI & Workflow Automation (coming soon) --------------------------
     Content is not final: this is the announcement, from the brief alone.
     When the offering is ready, replace the blocks with its story and drop
     `availability` so it reads like the others. */
  {
    slug: "ai-workflow-automation",
    name: "AI & Workflow Automation",
    category: "AI integration · AI agents · RPA automation",
    nav: { name: "AI & Automation", category: "AI agents & workflow automation", tag: "Coming soon" },
    availability: "coming-soon",
    status: "Coming soon",
    headline: "AI that fits the way your business works.",
    intro: [
      "We help businesses bring AI into their existing applications and workflows, build intelligent AI agents, and automate repetitive processes using RPA solutions.",
      "Our focus is on making existing products, business operations, and everyday workflows smarter through practical AI integration and automation.",
    ],
    blocks: [
      {
        kind: "capabilities",
        label: "Areas of focus",
        columns: 3,
        items: [
          { title: "Custom AI integration", body: "Bring AI capabilities into existing applications and business workflows, helping products become more intelligent and useful." },
          { title: "AI agents", body: "Build purpose-driven AI agents that assist with selected business tasks and workflows." },
          { title: "RPA automation", body: "Automate repetitive, rules-based processes using software bots to simplify everyday operations." },
        ],
      },
      {
        kind: "announcement",
        status: "Coming soon",
        title: "Something intelligent is in the works.",
        body: [
          "We're working on practical AI and automation solutions designed around real business needs. More details about this offering will be revealed soon.",
        ],
        visual: { hub: "AI", nodes: ["Your applications", "AI agents", "Automated workflows"] },
      },
    ],
    seo: {
      title: "AI & Workflow Automation | AI Agents & RPA | nuLyft",
      description: "Custom AI integration, AI agents and RPA automation from nuLyft, bringing practical AI into existing applications and everyday workflows. Coming soon.",
    },
  },
];

/** The project `/work` (and work.nulyfttech.com/) opens on. */
export const defaultProduct = products[0];

export const productNumber = (i: number) => String(i + 1).padStart(2, "0");

/** The local route. On the subdomain the script drops the `/work` prefix. */
export const productPath = (slug: string) => `/work/${slug}`;

/** The published address — every showcase page's canonical. */
export const productCanonical = (slug: string) => `${WORK_ORIGIN}/${slug}`;

/** "Discuss a similar project" and "Talk to our team" both go to the site's
    enquiry form, naming the project. */
export const enquiryHref = (p: Product) =>
  `/contact?product=${encodeURIComponent(p.name)}#contact-form`;

/** Selected Work's own copy: the note under the selector. It covers the whole
    collection — client projects and nuLyft's own platforms — so it names no
    single kind. The page ends on the site's shared CTA card and footer
    (`CtaFooter`). */
export const selectedWork = {
  note: "Client platforms and products developed within the nuLyft ecosystem.",
};
