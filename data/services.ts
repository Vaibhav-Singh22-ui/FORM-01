import type { PortfolioProject } from "./projects";

export interface StudioService {
  slug:
    | "website-design"
    | "website-development"
    | "landing-page-development"
    | "website-redesign";
  index: string;
  title: string;
  shortDescription: string;
  tags: string[];
  visualType: "design" | "development" | "landing" | "redesign";
  enquiryOption: string;
  whatItIs: string;
  whoNeedsIt: string[];
  whatsIncluded: string[];
  deliverables: string[];
  relevantProjectSlugs: PortfolioProject["slug"][];
}

export const studioServices: StudioService[] = [
  {
    slug: "website-design",
    index: "01",
    title: "Website Design",
    shortDescription:
      "Clear structure, thoughtful layouts, and visual identity translated into a cohesive, trustworthy web presence.",
    tags: ["UX planning", "Visual direction", "Design systems"],
    visualType: "design",
    enquiryOption: "Website Design",
    whatItIs:
      "Website design at FORM/01 is about organizing your message, visual hierarchy, and user journeys before a single line of production code is written—so visitors immediately understand what you offer and feel confident reaching out.",
    whoNeedsIt: [
      "Founders and businesses starting from scratch who need a credible visual identity online",
      "Teams whose current brand feels scattered across inconsistent pages or social links",
      "Products and services that need complex offerings explained clearly without clutter",
    ],
    whatsIncluded: [
      "User experience planning and page-by-page information hierarchy",
      "Visual direction (typography pairing, colour tokens, spacing rhythm)",
      "Responsive layout planning across mobile, tablet, and desktop breakpoints",
      "Reusable component & design system guidelines for consistent growth",
    ],
    deliverables: [
      "Structured page architecture and wireframe flow",
      "Cohesive visual UI direction tailored to your audience",
      "Interactive component patterns and responsive layout specifications",
    ],
    relevantProjectSlugs: ["vaibhav-portfolio", "teen-helpline"],
  },
  {
    slug: "website-development",
    index: "02",
    title: "Website Development",
    shortDescription:
      "Responsive, fast-loading, and maintainable websites built cleanly with Next.js, React, and modern CSS.",
    tags: ["Next.js & React", "Backend/DB scope", "Accessibility"],
    visualType: "development",
    enquiryOption: "Website Development",
    whatItIs:
      "Clean, production-grade frontend and full-stack web development using modern Next.js, React, TypeScript, and Tailwind CSS—paired with backend API and database integration when your project scope calls for it.",
    whoNeedsIt: [
      "Businesses ready to turn approved designs or ideas into a fast, live website",
      "Startups launching interactive web applications or multi-page platforms",
      "Teams requiring clean, maintainable code with proper SEO metadata and accessibility",
    ],
    whatsIncluded: [
      "Next.js (App Router) and React component architecture with TypeScript",
      "Mobile-first responsive implementation tested down to 320px phone widths",
      "Backend API and database integration where included in project scope",
      "Semantic HTML, keyboard accessibility, and technical SEO setup",
    ],
    deliverables: [
      "Responsive, production-ready Next.js / React codebase",
      "Configured metadata, sitemap, robots, and Open Graph previews",
      "Deployment setup and clean source code handover",
    ],
    relevantProjectSlugs: ["cinebid", "nirogi-tanman"],
  },
  {
    slug: "landing-page-development",
    index: "03",
    title: "Landing Page Development",
    shortDescription:
      "Focused pages crafted for product launches, campaigns, and turning visitors into qualified enquiries.",
    tags: ["Campaign pages", "Product launches", "Lead generation"],
    visualType: "landing",
    enquiryOption: "Landing Page Development",
    whatItIs:
      "A single, high-focus page engineered around one clear goal—whether launching a new product, promoting an educational cohort, or capturing leads from ads and referrals without distracting side-paths.",
    whoNeedsIt: [
      "Founders validating a new product or service before building a full multi-page site",
      "Coaching institutes, local businesses, or creators running campaigns that need enquiries",
      "Teams sending paid or organic traffic to a page that currently converts poorly",
    ],
    whatsIncluded: [
      "Above-the-fold clarity designed for immediate 5-second comprehension",
      "Conversion-focused section pacing (problem, proof, offer, FAQ, action)",
      "Direct enquiry, WhatsApp, email, or form integration paths",
      "Lightweight performance optimized for mobile data connections",
    ],
    deliverables: [
      "Single-page Next.js / React landing page ready to deploy",
      "Tested mobile & desktop conversion flow and CTA wiring",
      "On-page SEO tags and social share preview image",
    ],
    relevantProjectSlugs: ["cinebid", "vaibhav-portfolio"],
  },
  {
    slug: "website-redesign",
    index: "04",
    title: "Website Redesign",
    shortDescription:
      "Evaluate outdated layouts, fix mobile usability gaps, and sharpen your message without starting blindly.",
    tags: ["UX evaluation", "Mobile fixes", "Performance"],
    visualType: "redesign",
    enquiryOption: "Website Redesign",
    whatItIs:
      "A practical overhaul for websites that already exist but look dated, break on mobile phones, load sluggishly, or fail to communicate credibility to modern customers.",
    whoNeedsIt: [
      "Businesses embarrassed to share their current website link with prospective clients",
      "Sites built years ago that suffer from horizontal overflow or tiny text on phones",
      "Growing brands whose services have evolved beyond what their old site explains",
    ],
    whatsIncluded: [
      "Structured evaluation of your current pages, navigation, and mobile friction",
      "UX restructuring so visitors reach key services and contact paths faster",
      "Modern visual refresh preserving brand recognition while elevating quality",
      "Mobile usability cleanup, accessibility fixes, and performance improvements",
    ],
    deliverables: [
      "Clear audit summary of UX and mobile issues resolved",
      "Redesigned and rebuilt responsive website pages",
      "Redirect/metadata continuity check before launch",
    ],
    relevantProjectSlugs: ["nirogi-tanman", "teen-helpline"],
  },
];

export function getServiceBySlug(slug: string): StudioService | undefined {
  return studioServices.find((service) => service.slug === slug);
}
