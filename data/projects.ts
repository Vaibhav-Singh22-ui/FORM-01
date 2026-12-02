export type ProjectCategory =
  | "Web Applications"
  | "Interactive Platforms"
  | "Business & Wellness"
  | "Personal Branding";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  aspect?: "desktop" | "mobile";
}

export interface PortfolioProject {
  slug: "teen-helpline" | "cinebid" | "nirogi-tanman" | "vaibhav-portfolio";
  index: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  industryLabel: string;
  liveUrl: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  keyFeatures: string[];
  uxConsiderations: string[];
  technologies: string[];
  heroImage: string;
  heroImageAlt: string;
  gallery: ProjectGalleryItem[];
  accentColor: string;
  honestNote?: string;
}

export const portfolioCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Web Applications",
  "Interactive Platforms",
  "Business & Wellness",
  "Personal Branding",
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "teen-helpline",
    index: "01",
    title: "TeenHelpline",
    shortTitle: "TeenHelpline",
    category: "Web Applications",
    industryLabel: "Emotional Wellness Platform",
    liveUrl: "https://teen-helpline.vercel.app/",
    shortDescription:
      "An interactive emotional wellness web platform for teenagers featuring Buddy AI in English, Hindi, and Hinglish, guided calming activities, mindfulness articles, and anonymous community support.",
    overview:
      "TeenHelpline is an interactive wellness web application built to give teenagers a welcoming, approachable space to explore mood check-ins, calming exercises, and supportive resources across languages they naturally speak.",
    challenge:
      "Teenagers often find formal mental-health directories intimidating or hard to relate to. The interface needed to feel warm, calm, private, and immediately usable on mobile phones without overwhelming first-time visitors.",
    solution:
      "Designed a mood-first onboarding flow paired with soft, low-stress colour contrast, clear navigation to Calm Zone activities, multilingual support (English, Hindi, and Hinglish) for the Buddy AI companion, and accessible paths to support resources.",
    keyFeatures: [
      "Mood check-in welcome screen tailored to how the visitor feels",
      "Buddy AI companion supporting English, Hindi, and Hinglish conversations",
      "Calm Zone with guided breathing (Breathing Orbit) and interactive calming activities (Ocean Drift, Bubble Burst)",
      "Mindfulness and wellness articles with clear reading-time labels",
      "Anonymous community space and support/safety resource links",
    ],
    uxConsiderations: [
      "Gentle colour hierarchy and uncluttered card spacing to avoid visual overwhelm",
      "Direct two-tap access to Buddy or Calm Zone right from the hero",
      "Mobile-friendly navigation drawer and thumb-friendly activity cards",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Responsive CSS"],
    heroImage: "/images/projects/teen-helpline-hero.webp",
    heroImageAlt:
      "TeenHelpline homepage showing the calming teal hero, Buddy AI CTA, and Calm Zone access",
    accentColor: "#0F766E",
    honestNote:
      "Presented as an interactive wellness and self-care web platform—not a clinically validated service or substitute for professional therapy.",
    gallery: [
      {
        src: "/images/projects/teen-helpline-hero.webp",
        alt: "TeenHelpline main hero screen with Talk To Buddy and Explore Calm Zone buttons",
        caption: "Main landing experience after mood selection with clear support paths",
        aspect: "desktop",
      },
      {
        src: "/images/projects/teen-helpline-mood.webp",
        alt: "TeenHelpline anonymous mood check-in modal with Sad, Stressed, Lonely, Anxious, Angry, Happy, and Calm options",
        caption: "Anonymous mood check-in flow to personalize the visitor's starting space",
        aspect: "desktop",
      },
      {
        src: "/images/projects/teen-helpline-detail.webp",
        alt: "TeenHelpline Calm Zone featuring Breathing Orbit, Ocean Drift, and Bubble Burst activities",
        caption: "Calm Zone interactive activities grid for guided breathing and stress relief",
        aspect: "desktop",
      },
      {
        src: "/images/projects/teen-helpline-mobile.webp",
        alt: "TeenHelpline mobile layout showing stacked illustration, mood badge, and touch-friendly buttons",
        caption: "Mobile viewport adaptation with full-width tap targets",
        aspect: "mobile",
      },
    ],
  },
  {
    slug: "cinebid",
    index: "02",
    title: "Cinebid",
    shortTitle: "Cinebid",
    category: "Interactive Platforms",
    industryLabel: "Multiplayer Auction Platform",
    liveUrl: "https://cinebid-ashen.vercel.app/",
    shortDescription:
      "An interactive multiplayer auction platform offering both a live Movie Auction arena and an IPL Mega Auction hub with room codes, squad building, and real-time bidding mechanics.",
    overview:
      "Cinebid is an interactive web platform built around two distinct multiplayer auction experiences—bidding on iconic theatrical films to assemble a winning studio slate, and running an IPL-style T20 cricket franchise squad auction.",
    challenge:
      "Multiplayer game interfaces easily become cluttered with rules, quotas, room codes, and live bidding controls. Visitors needed to understand both modes within seconds and jump straight into creating or joining a room.",
    solution:
      "Structured the entry screen as a high-contrast dual-arena selector with clear rule summaries (slate size, squad quota, overseas caps), an immediate room-code join bar, and curated film/player previews underneath.",
    keyFeatures: [
      "Dual auction arenas: Cinebid Movie Auction and IPL Mega Auction Hub",
      "Room creation and instant room-code joining for multiplayer sessions",
      "Movie slate drafting across curated Bollywood, South Pan-India, and Hollywood titles",
      "IPL franchise squad building with quota rules (12–18 players, overseas limits, Playing 11)",
      "Featured theatrical film cards and cricketer stats previews on the hub page",
    ],
    uxConsiderations: [
      "High-contrast dark arena styling to differentiate distinct game modes with colour coding",
      "Scannable 3-column rule summary pills inside each arena card before starting",
      "Single-input room invitation code bar positioned directly below the primary actions",
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Responsive UI"],
    heroImage: "/images/projects/cinebid-hero.webp",
    heroImageAlt:
      "Cinebid dual auction arena selector showing Cinebid Movie Auction and IPL Mega Auction Hub",
    accentColor: "#F59E0B",
    honestNote:
      "Built as an interactive web application demonstrating complex multiplayer flows and structured game UI.",
    gallery: [
      {
        src: "/images/projects/cinebid-hero.webp",
        alt: "Cinebid Choose Your Auction Arena screen comparing Movie Auction and IPL Mega Auction Hub",
        caption: "Dual-arena entry screen with concise rule summaries for each mode",
        aspect: "desktop",
      },
      {
        src: "/images/projects/cinebid-detail.webp",
        alt: "Cinebid room code join bar and Featured Theatrical Masterpieces and IPL Cricketers grids",
        caption: "Room-code join bar and curated movie & cricketer preview carousels",
        aspect: "desktop",
      },
    ],
  },
  {
    slug: "nirogi-tanman",
    index: "03",
    title: "Nirogi Tanman",
    shortTitle: "Nirogi Tanman",
    category: "Business & Wellness",
    industryLabel: "Integrative Healthcare Platform",
    liveUrl: "https://real-life-nirogi-tanman-website.vercel.app/",
    shortDescription:
      "A comprehensive digital wellness and integrative healthcare web platform connecting doctor discovery, yoga specialists, AI wellness tools, structured programmes, a product catalogue, and consultation enquiries.",
    overview:
      "Nirogi Tanman brings multiple healthcare and holistic wellness user journeys—doctor discovery, therapeutic yoga specialists, wellness programmes, articles, and a shop catalogue—into one structured web experience.",
    challenge:
      "Multi-service wellness platforms often bury core actions like booking a consultation or finding the right specialist beneath too many menus and long text blocks.",
    solution:
      "Organized the site around clear top-level navigation (About, Services, Shop, Programmes, Resources, Contact, Book Consultation) and modular discovery grids so visitors can browse practitioners, programmes, or articles smoothly.",
    keyFeatures: [
      "Doctor and specialist discovery cards with profile and booking paths",
      "Therapeutic yoga specialist listings alongside medical care categories",
      "AI wellness tools and structured recovery programme sections",
      "Integrative wellness product catalogue (Shop) and resource articles",
      "Dedicated consultation booking flow and contact/enquiry form",
    ],
    uxConsiderations: [
      "Clear separation between practitioner discovery, structured programmes, and e-commerce catalogue",
      "Consistent action hierarchy with prominent Book Consultation CTAs",
      "Modular card architecture designed to hold dense healthcare information cleanly",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "App Router"],
    heroImage: "/images/projects/nirogi-tanman-hero.webp",
    heroImageAlt:
      "Nirogi Tanman homepage hero featuring Therapeutic Yoga Programs and consultation navigation",
    accentColor: "#3F6212",
    honestNote:
      "Case study describes the website's implemented structure and user journeys only; displayed practitioner profiles, figures, and platform copy belong to the site itself and are not presented as independently verified credentials or FORM/01 client results.",
    gallery: [
      {
        src: "/images/projects/nirogi-tanman-hero.webp",
        alt: "Nirogi Tanman hero banner with navigation for About, Services, Shop, Programmes, Resources, and Book Consultation",
        caption: "Editorial hero banner and multi-journey top navigation",
        aspect: "desktop",
      },
      {
        src: "/images/projects/nirogi-tanman-detail.webp",
        alt: "Nirogi Tanman featured doctors and therapeutic yoga specialist discovery cards",
        caption: "Structured practitioner discovery grids with View Profile and Book actions",
        aspect: "desktop",
      },
    ],
  },
  {
    slug: "vaibhav-portfolio",
    index: "04",
    title: "Vaibhav Singh Portfolio",
    shortTitle: "Vaibhav Portfolio",
    category: "Personal Branding",
    industryLabel: "Developer & Analyst Portfolio",
    liveUrl: "https://my-portfolio-three-tau-18.vercel.app/",
    shortDescription:
      "A bold personal developer portfolio designed to present software engineering projects, data analytics skills, academic background, and direct hiring calls-to-action.",
    overview:
      "A focused personal branding website built for Vaibhav Singh to communicate technical versatility across frontend web development and Python data analytics while making it effortless for recruiters or clients to get in touch.",
    challenge:
      "Student and early-career developer portfolios often blend together using identical dark templates that fail to show personality or organize mixed skills (web dev + analytics) clearly.",
    solution:
      "Paired a high-contrast editorial yellow hero with crisp portrait framing, floating discipline tags, a structured Selected Work showcase, categorized technical skills, and a direct Hire Me / Contact pathway.",
    keyFeatures: [
      "Distinctive personal hero with portrait framing and role badges",
      "Dedicated About section covering B.Tech Computer Science and analytics focus",
      "Numbered Selected Work showcase (#01–#03) with technology tags",
      "Categorized Skills & Expertise matrix (Frontend, Languages, Data Analytics, Tools)",
      "Persistent Hire Me CTA and clean contact section",
    ],
    uxConsiderations: [
      "Strong visual personality above the fold that communicates role focus in seconds",
      "Clear grouping of technical skills into scannable categories rather than an unorganized tag cloud",
      "Smooth anchor navigation across Home, About, Work, and Contact",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Lucide React"],
    heroImage: "/images/projects/vaibhav-portfolio-hero.webp",
    heroImageAlt:
      "Vaibhav Singh personal portfolio hero with yellow dotted grid, portrait, and role badges",
    accentColor: "#EAB308",
    gallery: [
      {
        src: "/images/projects/vaibhav-portfolio-hero.webp",
        alt: "Vaibhav Singh Portfolio hero section with Software Developer, Data Analyst, and Problem Solver badges",
        caption: "Distinctive editorial hero introducing focus areas and Hire Me CTA",
        aspect: "desktop",
      },
      {
        src: "/images/projects/vaibhav-portfolio-detail.webp",
        alt: "Vaibhav Singh Portfolio Selected Work 3-column showcase with numbered project cards",
        caption: "Numbered Selected Work grid presenting web and data analytics projects",
        aspect: "desktop",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}
