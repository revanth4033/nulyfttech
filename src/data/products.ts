/**
 * nuLyft Work — the product showcase (`/work`, published on
 * work.nulyfttech.com). Rendered by `components/showcase/*`, switched by
 * `scripts/showcase.ts`.
 *
 * Copy comes from `docs/product_content.md` (Content Master v1.0), set in
 * the house sentence case. Each product tells its story as an ordered list
 * of blocks, so a product can drop a block it has nothing for (Fleet
 * Management has no screens yet) or carry two spotlights (NxtDealer). To add
 * a product, append an entry to `products`; its route, selector item,
 * metadata and subdomain path all follow from it — the subdomain rewrite in
 * `vercel.json` lists the slugs and needs the new one too.
 */
import type { ImageMetadata } from "astro";

import cortexRanked from "../assets/images/cap-design/aster-feature.jpg";
import cortexDashboard from "../assets/images/cap-design/aster-hero.jpg";
import cortexPipeline from "../assets/images/cap-design/aster-feature-3.jpg";
import dealerStock from "../assets/images/cap-design/auto-feature-5.jpg";
import dealerTemplates from "../assets/images/cap-design/auto-feature-4.jpg";
import dealerMarketplace from "../assets/images/cap-design/auto-feature.jpg";

/** The public home of the showcase. Canonical URLs point here. */
export const WORK_ORIGIN = "https://work.nulyfttech.com";
/** Where the showcase's links to the rest of the site go when it is served there. */
export const MAIN_ORIGIN = "https://nulyfttech.com";

export interface Shot {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Capability {
  title: string;
  body: string;
  /** Marks the capabilities where AI does the work — shown as a tag. */
  ai?: boolean;
}

export type Block =
  | { kind: "challenge"; id?: string; label: string; body: string[] }
  | {
      kind: "gallery";
      id?: string;
      label: string;
      frame: "browser" | "phone";
      shots: Shot[];
      note: string;
    }
  | {
      kind: "capabilities";
      id?: string;
      label: string;
      items: Capability[];
      /** Cards across on desktop; two by default. */
      columns?: 2 | 3;
    }
  /** A product still in the works: what is coming, beside the connected
      picture, with the enquiry button. */
  | {
      kind: "announcement";
      id?: string;
      status: string;
      title: string;
      body: string[];
      visual: { hub: string; nodes: [string, string, string] };
    }
  | {
      kind: "spotlight";
      id?: string;
      label: string;
      title: string;
      body: string[];
      /** A step-by-step flow drawn as connected chips. */
      flow?: { label: string; steps: string[]; icons?: FlowIcon[] };
      /** The worked example of two dealers, drawn as a pair of cards. */
      example?: {
        label: string;
        parties: { place: string; text: string }[];
        outcome: string;
      };
      /** A numbered how-to list. */
      steps?: { label: string; items: string[] };
      /** A list of facts, drawn as chips. */
      list?: { label: string; items: string[] };
      /** Text after the visual. */
      after?: string[];
      /** A qualifying note, set apart. */
      note?: string;
    }
  | { kind: "status"; id?: string; label: string; status: string; body: string[] }
  | { kind: "value"; id?: string; label: string; items: string[] };

export type FlowIcon = "vehicle" | "device" | "data" | "platform";

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** The selector's own label, where it differs from the page's. */
  nav?: { name?: string; category?: string; tag?: string };
  /**
   * `demo` (the default): "Demo available" and "Request a demo".
   * `coming-soon`: neither — the offering is not ready to demonstrate; it
   * invites a conversation ("Talk to our team") and carries no demo CTA.
   */
  availability?: "demo" | "coming-soon";
  headline: string;
  intro: string[];
  /** A status chip in the intro: beside "Demo available", or alone. */
  status?: string;
  secondary?: { label: string; target: string };
  blocks: Block[];
  seo: { title: string; description: string };
}

export const products: Product[] = [
  /* --- 01 Cortex ---------------------------------------------------------- */
  {
    slug: "cortex",
    name: "Cortex",
    category: "AI recruitment intelligence",
    headline: "Intelligent recruitment. Powered by AI.",
    intro: [
      "Cortex is an AI-powered recruitment management platform designed to simplify staffing operations. It connects job requirements, candidate discovery, resume analysis, screening, interview management, and candidate deployment within one unified platform.",
      "By combining AI-driven candidate intelligence with structured recruitment workflows, Cortex helps recruitment teams identify relevant talent and manage hiring operations more effectively.",
    ],
    secondary: { label: "Explore AI capabilities", target: "cortex-ai" },
    blocks: [
      {
        kind: "challenge",
        label: "The challenge",
        body: [
          "Staffing companies manage multiple hiring requirements across different client organizations. Recruiters source candidates, review resumes, evaluate qualifications, coordinate interviews, and manage deployments.",
          "Handling these activities across disconnected tools and processes can make recruitment operations difficult to organize and track.",
        ],
      },
      {
        kind: "gallery",
        label: "Product interface",
        frame: "browser",
        shots: [
          {
            src: cortexRanked,
            alt: "Ranked candidates for a job description, each with vector, AI and final scores and their matched and missed skills",
            caption: "Candidates ranked against a job description, with matched and missed skills.",
          },
          {
            src: cortexDashboard,
            alt: "Recruitment dashboard with profiles shared, submissions, open requirements and a hiring pipeline chart",
            caption: "Recruitment activity and the hiring pipeline at a glance.",
          },
          {
            src: cortexPipeline,
            alt: "The hiring pipeline for one requirement",
            caption: "Each requirement's candidates, stage by stage.",
          },
        ],
        note: "Product design screens, shown with sample data.",
      },
      {
        kind: "capabilities",
        label: "Core capabilities",
        items: [
          { title: "Job requirement management", body: "Manage client job requirements and organize recruitment activities around individual hiring needs." },
          { title: "AI resume parsing", body: "Extract and organize relevant candidate information from resumes to simplify profile review.", ai: true },
          { title: "Intelligent job description analysis", body: "Analyze job descriptions and identify the skills, qualifications, and expertise required for a particular role.", ai: true },
          { title: "AI candidate scoring", body: "Evaluate candidate profiles against job requirements and generate match scores to help recruiters prioritize relevant candidates.", ai: true },
          { title: "Custom AI skills (Cortex Brains)", body: "Create specialized AI skill definitions based on specific technologies, roles, and domain knowledge. Recruiters can upload these skills to Cortex and use them alongside job descriptions to identify candidates with matching expertise.", ai: true },
          { title: "Candidate profile summarization", body: "Generate concise candidate summaries to help recruiters understand relevant experience and qualifications.", ai: true },
          { title: "Recruitment pipeline management", body: "Manage candidate screening, interview stages, recruitment progress, and deployment to client companies." },
        ],
      },
      {
        kind: "spotlight",
        id: "cortex-ai",
        label: "AI innovation spotlight",
        title: "From job descriptions to intelligent candidate discovery.",
        body: [
          "Cortex brings together job description analysis and customizable AI skills to create a more targeted candidate discovery process.",
          "Recruiters can define specialized skills based on their knowledge of a particular role or technology. Cortex uses these skill definitions alongside job requirements to evaluate candidate profiles and surface high-scoring matches.",
        ],
        flow: {
          label: "Illustrative workflow",
          steps: ["Job description", "AI skill extraction", "Custom skill selection", "Candidate evaluation", "Match scores"],
        },
        note: "High-scoring matches, including 90%+ results, can help recruiters prioritize candidates for further review. Scores are indicators of matching criteria, not guarantees of candidate suitability.",
      },
      {
        kind: "value",
        label: "Business value",
        items: [
          "More structured recruitment operations.",
          "AI-assisted candidate identification.",
          "Better visibility into candidate profiles and matching criteria.",
          "Organized recruitment workflows from requirements to deployment.",
        ],
      },
    ],
    seo: {
      title: "Cortex | AI Recruitment Intelligence Platform | nuLyft",
      description: "AI-assisted recruitment management with intelligent candidate matching, resume parsing, candidate scoring, and customizable AI skills.",
    },
  },

  /* --- 02 Fleet Management ------------------------------------------------ */
  {
    slug: "fleet-management",
    name: "Fleet Management",
    category: "GPS tracking & telematics",
    headline: "Connected vehicles. Smarter fleet visibility.",
    intro: [
      "Fleet Management is a GPS-enabled vehicle tracking and management platform designed for car rental businesses and fleet operators.",
      "By connecting vehicle-mounted telematics devices with a centralized application, the platform brings live vehicle information, tracking data, and event monitoring into one unified experience.",
      "It helps fleet operators monitor their vehicles and access important vehicle-related information through a modern management interface.",
    ],
    status: "Under testing",
    secondary: { label: "Explore platform capabilities", target: "fleet-management-capabilities" },
    blocks: [
      {
        kind: "challenge",
        label: "The challenge",
        body: [
          "Fleet operators need continuous visibility into their vehicles and the information generated by connected tracking devices.",
          "Accessing vehicle locations, monitoring vehicle activity, and reviewing telematics data can become difficult when information is fragmented or presented through outdated interfaces.",
          "The objective is to bring this information together through a clear and intuitive fleet management experience.",
        ],
      },
      {
        kind: "spotlight",
        label: "Technology spotlight",
        title: "From connected devices to centralized fleet intelligence.",
        body: [
          "Fleet Management connects physical vehicles, GPS hardware, telematics data, and a centralized digital application.",
        ],
        flow: {
          label: "Data flow",
          steps: ["Connected vehicles", "GPS / telematics devices", "Vehicle data", "Fleet Management platform"],
          icons: ["vehicle", "device", "data", "platform"],
        },
        list: {
          label: "Available information can include",
          items: [
            "Live vehicle location",
            "Latitude and longitude",
            "Ignition status",
            "Speed",
            "Device-supported telemetry",
            "Configured vehicle events",
          ],
        },
      },
      {
        kind: "capabilities",
        id: "fleet-management-capabilities",
        label: "Core capabilities",
        items: [
          { title: "Live GPS vehicle tracking", body: "View vehicle locations and geographic coordinates through connected tracking devices." },
          { title: "Real-time vehicle monitoring", body: "Access available vehicle information, including ignition status, speed, GPS coordinates, and other supported telemetry." },
          { title: "Telematics device integration", body: "Connect supported GPS tracking hardware, including Teltonika devices, to retrieve vehicle-related information." },
          { title: "Configurable event monitoring", body: "Allow administrators to configure event conditions and monitor when supported vehicle events occur." },
          { title: "Centralized fleet visibility", body: "Bring connected vehicle information together within a unified interface for easier fleet monitoring and management." },
        ],
      },
      {
        kind: "status",
        label: "Product development status",
        status: "Under testing",
        body: [
          "Product design and development are complete. The application is undergoing final functional testing and validation of data fetching and display from connected telematics devices.",
          "Demonstrations are available.",
        ],
      },
      {
        kind: "value",
        label: "Business value",
        items: [
          "Centralized visibility into fleet operations.",
          "Live access to available vehicle information.",
          "Connected telematics infrastructure.",
          "A more intuitive vehicle monitoring experience.",
        ],
      },
    ],
    seo: {
      title: "Fleet Management | GPS Tracking & Telematics | nuLyft",
      description: "Fleet management platform featuring GPS tracking, telematics integration, live vehicle monitoring, and event management.",
    },
  },

  /* --- 03 NxtDealer ------------------------------------------------------- */
  {
    slug: "nxtdealer",
    name: "NxtDealer",
    category: "AI-powered dealer commerce",
    headline: "Manage inventory. Create with AI. Discover new opportunities.",
    intro: [
      "NxtDealer is an AI-powered two-wheeler dealer platform that brings vehicle inventory management, promotional content creation, and dealer-to-dealer trading into one connected mobile experience.",
      "From organizing vehicle stock and generating promotional content to discovering available inventory across the dealer network, NxtDealer helps dealers manage more of their vehicle business through a single platform.",
    ],
    secondary: { label: "Explore AI capabilities", target: "nxtdealer-ai" },
    blocks: [
      {
        kind: "challenge",
        label: "The challenge",
        body: [
          "Two-wheeler dealers need to manage inventory, promote available vehicles, discover additional stock, and connect with other dealers.",
          "These activities often happen across different tools and disconnected business relationships.",
          "A dealer may have demand for a particular vehicle but limited stock, while another dealer may have available inventory without enough local demand.",
          "NxtDealer connects these everyday dealership activities through a shared dealer ecosystem.",
        ],
      },
      {
        kind: "gallery",
        label: "Product interface",
        frame: "phone",
        shots: [
          {
            src: dealerStock,
            alt: "Stock and reels screen listing vehicles with stock metrics, mark-as-sold, generate-ad and marketplace-visibility controls",
            caption: "Vehicle stock, with an ad a tap away.",
          },
          {
            src: dealerTemplates,
            alt: "Choose template screen showing promotional templates for a selected motorcycle",
            caption: "Templates for AI-generated posts and reels.",
          },
          {
            src: dealerMarketplace,
            alt: "Marketplace screen of vehicles listed by other dealers, each with WhatsApp and contact buttons",
            caption: "The dealer marketplace, with direct contact.",
          },
        ],
        note: "Product design screens, shown with sample data.",
      },
      {
        kind: "capabilities",
        label: "Core capabilities",
        items: [
          { title: "Vehicle inventory management", body: "Add, organize, and manage vehicle stock with detailed specifications and photographs." },
          { title: "AI-powered promotional content", body: "Transform vehicle photos into promotional posts and reels using available formats, templates, music, and voice customization.", ai: true },
          { title: "Dealer-to-dealer marketplace", body: "Publish selected inventory and make vehicles discoverable to other dealers looking for matching stock." },
          { title: "AI-powered inventory recommendations", body: "Identify potential inventory opportunities between dealers by analyzing vehicle demand, sales patterns, and stock availability.", ai: true },
          { title: "Direct dealer connections", body: "Discover available vehicles and contact other dealers directly through WhatsApp or phone." },
        ],
      },
      {
        kind: "spotlight",
        id: "nxtdealer-ai",
        label: "AI innovation spotlight",
        title: "Turning dealer networks into intelligent trading opportunities.",
        body: [
          "NxtDealer goes beyond traditional inventory management and vehicle listings.",
          "Its AI recommendation capability identifies potential connections between dealers based on their inventory and sales patterns.",
        ],
        example: {
          label: "Example workflow",
          parties: [
            { place: "Visakhapatnam", text: "Regularly sells Suzuki Access 125 scooters and has limited stock available." },
            { place: "Hyderabad", text: "Has more Access 125 vehicles in inventory but fewer local customers looking for them." },
          ],
          outcome: "NxtDealer identifies this potential relationship and recommends the Hyderabad dealer as a possible inventory source for the Visakhapatnam dealer.",
        },
        flow: {
          label: "The process",
          steps: ["Dealer sales patterns", "Inventory analysis", "AI recommendation", "Dealer connection", "Potential stock opportunity"],
        },
        after: ["This helps dealers discover opportunities beyond their existing inventory and local network."],
        note: "Recommendations point to potential opportunities; dealers decide whether to connect.",
      },
      {
        kind: "spotlight",
        label: "AI content creation",
        title: "From vehicle photos to promotional content, powered by AI.",
        body: [
          "Dealers can select a vehicle from their inventory and transform its photographs into promotional content.",
        ],
        steps: {
          label: "The workflow includes",
          items: [
            "Select a vehicle.",
            "Choose a promotional format, such as a post or reel.",
            "Select a suitable template.",
            "Customize music and voice options.",
            "Generate, preview, and refine the content before sharing.",
          ],
        },
      },
      {
        kind: "value",
        label: "Business value",
        items: [
          "Organized vehicle inventory.",
          "Easier promotional content creation.",
          "Greater inventory visibility across the dealer network.",
          "AI-assisted stock sourcing opportunities.",
          "Direct connections between dealers.",
        ],
      },
    ],
    seo: {
      title: "NxtDealer | AI-Powered Dealer Commerce Platform | nuLyft",
      description: "A two-wheeler dealer platform for inventory management, AI-powered promotional content, marketplace discovery, and inventory recommendations.",
    },
  },

  /* --- 04 AI & Workflow Automation (coming soon) --------------------------
     Content is not final: this is the announcement, from the brief alone.
     When the offering is ready, replace the blocks with its story and drop
     `availability` so it carries the demo CTA like the others. */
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

/** The product `/work` (and work.nulyfttech.com/) opens on. */
export const defaultProduct = products[0];

export const productNumber = (i: number) => String(i + 1).padStart(2, "0");

/** The local route. On the subdomain the script drops the `/work` prefix. */
export const productPath = (slug: string) => `/work/${slug}`;

/** The published address — every showcase page's canonical. */
export const productCanonical = (slug: string) => `${WORK_ORIGIN}/${slug}`;

/** "Request a demo" and "Talk to our team" both go to the site's enquiry
    form, naming the product. */
export const enquiryHref = (p: Product) =>
  `/contact?product=${encodeURIComponent(p.name)}#contact-form`;
