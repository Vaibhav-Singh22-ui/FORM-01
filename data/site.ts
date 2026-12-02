export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: "FORM/01",
  tagline: "Build better. Make an impression.",
  positioning: "Independent digital studio based in India.",
  studioTypeNote: "Independent studio · Founder-led by Vaibhav Singh",
  coreMessage:
    "We design and build modern digital experiences for businesses, startups and individuals.",
  shortPositioning:
    "An independent digital studio based in India, designing and building sharp, responsive websites and web applications.",

  seo: {
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL || "https://form01-orpin.vercel.app",
    defaultTitle: "FORM/01 — Independent Digital Studio · India",
    titleTemplate: "%s | FORM/01",
    defaultDescription:
      "Independent digital studio based in India. We design and build modern, responsive websites and interactive web applications for businesses, startups, and individuals.",
  },

  contact: {
    founderName: "Vaibhav Singh",
    email: "vaibhavsingh9862@gmail.com",
    phoneDisplay: "+91 78170 42181",
    phoneRaw: "7817042181",
    phoneHref: "tel:+917817042181",
    whatsappNumber: "917817042181",
    whatsappHref: "https://wa.me/917817042181",
    locationLabel: "India · Working remotely with clients",
    responseExpectation: "Direct founder communication · Replies within 1 business day",
    /**
     * Leave empty ("") until the NestJS backend endpoint is deployed, or set
     * NEXT_PUBLIC_API_URL in environment variables to auto-wire /api/v1/enquiries.
     */
    formEndpoint: process.env.NEXT_PUBLIC_API_URL
      ? `${process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")}/api/v1/enquiries`
      : "",
  },

  // Only include verified public links
  socials: [] as SocialLink[],

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  footerColumns: {
    studio: [
      { label: "Home", href: "/" },
      { label: "Selected Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
    ],
    details: [
      { label: "Process", href: "/process" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
    ],
  },

  capabilities: [
    "Website Strategy",
    "UI/UX Design",
    "Web Development",
    "Responsive Experiences",
    "Interactive Web Applications",
  ],

  hero: {
    eyebrow: "INDEPENDENT DIGITAL STUDIO · INDIA",
    headlineStart: "Your next website should ",
    headlineHighlight: "do more",
    headlineEnd: " than look good.",
    supportingCopy:
      "We design and build sharp, high-performing websites for businesses ready to make a stronger first impression.",
    primaryCta: "Start a Project",
    secondaryCta: "Explore Our Work",
  },

  whyForm01: [
    {
      index: "01",
      title: "Direct founder communication",
      description:
        "You talk directly with Vaibhav—the person planning, designing, and writing the code for your website—so nothing gets lost in handoffs.",
    },
    {
      index: "02",
      title: "Thoughtful design",
      description:
        "Every layout starts with clear content hierarchy and visual restraint, making it effortless for visitors to understand what you offer.",
    },
    {
      index: "03",
      title: "Modern development",
      description:
        "Built with Next.js, React, TypeScript, and modern CSS for clean maintainability, crisp semantics, and reliable cross-browser behavior.",
    },
    {
      index: "04",
      title: "Mobile-first implementation",
      description:
        "Designed for real Android phones and small screens first—comfortable tap targets, fluid typography, and zero horizontal overflow.",
    },
    {
      index: "05",
      title: "Clear scope and communication",
      description:
        "Honest estimates, transparent deliverables, and regular progress checkpoints instead of vague promises or surprise extras.",
    },
    {
      index: "06",
      title: "Practical solutions over complexity",
      description:
        "Only the pages, interactions, and integrations your business actually needs—keeping your website fast to launch and easy to maintain.",
    },
  ],

  processSteps: [
    {
      step: "01",
      title: "Discover",
      summary: "Understand the business, audience, goals, and requirements.",
      description:
        "We start with a focused conversation about what your business does, who needs to trust your website, and what actions visitors should take.",
      clientReceives: [
        "Written project summary & goals alignment",
        "Audience and key user-journey priorities",
        "Initial technical & content checklist",
      ],
    },
    {
      step: "02",
      title: "Plan",
      summary: "Define website structure, content, and project scope.",
      description:
        "Before designing visuals, we agree on the exact pages, sections, copy responsibilities, and quote—so scope stays crystal clear.",
      clientReceives: [
        "Page-by-page sitemap and section outline",
        "Clear scope boundaries & milestone plan",
        "Content & asset preparation list",
      ],
    },
    {
      step: "03",
      title: "Design",
      summary: "Create the visual direction and user experience.",
      description:
        "We craft the typography, colour hierarchy, layout rhythm, and mobile-first interface structure tailored to your brand.",
      clientReceives: [
        "Cohesive visual direction & layout system",
        "Responsive component & section previews",
        "Review checkpoint before full build",
      ],
    },
    {
      step: "04",
      title: "Develop",
      summary: "Build responsive pages and implement functionality.",
      description:
        "Your design is engineered into clean, semantic Next.js and React code with accessible interactions, metadata, and structured data.",
      clientReceives: [
        "Working staging preview URL to test live",
        "Responsive implementation across viewports",
        "Configured enquiry paths & SEO metadata",
      ],
    },
    {
      step: "05",
      title: "Test & Launch",
      summary:
        "Check responsiveness, performance, accessibility, and functionality before deployment.",
      description:
        "We verify every route, link, form validation flow, and mobile breakpoint before deploying to production and handing everything over.",
      clientReceives: [
        "Cross-device & mobile QA verification",
        "Production deployment & domain connection guidance",
        "Clean source code & handover notes",
      ],
    },
  ],
  processNote:
    "Project timelines depend on total page scope, feature complexity, and how quickly content and feedback are ready. Exact milestones are agreed before work begins.",

  pricingPlans: [
    {
      id: "Starter website",
      name: "Starter Website",
      price: "From ₹4,999",
      summary:
        "A clean, responsive one-page website for an individual, freelancer, or small local business.",
      featured: false,
      enquiryOption: "Starter website (from ₹4,999)",
      features: [
        "Custom single-page layout tailored to your brand",
        "Mobile-first responsive build (320px to desktop)",
        "Clear service overview & direct enquiry section",
        "Basic on-page SEO titles, descriptions & Open Graph",
        "Clean source code & deployment guidance",
      ],
      notIncluded: [
        "Multi-page architecture or CMS",
        "Domain registration & hosting fees",
        "Custom backend or paid third-party subscriptions",
      ],
      ctaLabel: "Enquire for Starter",
    },
    {
      id: "Business website",
      name: "Business Website",
      price: "From ₹9,999",
      summary:
        "A multi-section or small multi-page website built to present services, work, and credibility clearly.",
      featured: true,
      badge: "Popular choice",
      enquiryOption: "Business website (from ₹9,999)",
      features: [
        "Tailored multi-page or rich multi-section structure",
        "Bespoke editorial layout & typography system",
        "Dedicated services, showcase, FAQ & about pages",
        "Configured email, phone & WhatsApp enquiry flows",
        "Cross-device layout, keyboard & accessibility QA",
      ],
      notIncluded: [
        "Domain, hosting & paid third-party tools",
        "Custom full-stack dashboards or user accounts",
        "Original copywriting or photography shoots",
      ],
      ctaLabel: "Enquire for Business",
    },
    {
      id: "Custom build",
      name: "Custom Build",
      price: "Let's Discuss",
      summary:
        "Interactive web applications, custom workflows, database/API integrations, or larger multi-page platforms.",
      featured: false,
      enquiryOption: "Custom build",
      features: [
        "Scoped around your exact product or business requirements",
        "Interactive UI flows & multi-step user journeys",
        "Backend API, database, or third-party integrations",
        "Phased milestones with clear proposal pricing",
        "Post-launch technical handover & documentation",
      ],
      notIncluded: [
        "Third-party API usage & cloud hosting bills",
        "Ongoing retainers unless agreed separately",
      ],
      ctaLabel: "Discuss Your Project",
    },
  ],
  pricingFactors: [
    {
      title: "Domain & hosting costs",
      description:
        "Domain registration and hosting plans are billed directly to your own accounts so you retain full ownership and control.",
    },
    {
      title: "Paid integrations & subscriptions",
      description:
        "Email services, analytics tools, payment gateways, or third-party SaaS subscriptions (if needed) are separate from studio fees.",
    },
    {
      title: "Custom requirements & page count",
      description:
        "Interactive applications, custom backends, extra pages, or bespoke content creation adjust the final quoted scope.",
    },
  ],
  pricingFootnote:
    "Domain, hosting, paid integrations, copywriting, and third-party subscriptions are not included in base build prices and may be billed separately. Final quotes depend on confirmed scope, and reasonable revision rounds are agreed upfront in each proposal.",

  about: {
    eyebrow: "ABOUT FORM/01",
    badge: "Independent studio · Founder-led",
    heading: "Founder-led craft. Clear thinking from start to launch.",
    intro:
      "FORM/01 is an independent digital studio founded by Vaibhav Singh in India. Instead of bloated agency layers, every project is planned, designed, and built with direct founder involvement.",
    background:
      "With a background in Computer Science and Artificial Intelligence & Machine Learning (B.Tech), Vaibhav combines strong technical fundamentals with an eye for clean editorial design—building websites and interactive web applications that are fast, understandable, and dependable.",
    approach:
      "We focus on practical solutions: crisp visual hierarchy, mobile-first layouts tested on real phone widths, clean Next.js and React codebases, and honest communication about scope and trade-offs.",
    values: [
      {
        title: "Clarity",
        description:
          "Websites structured so visitors immediately grasp what you do and how to reach you—no jargon or clutter.",
      },
      {
        title: "Quality",
        description:
          "Careful attention to typography, spacing, responsiveness, and semantic HTML across every screen size.",
      },
      {
        title: "Honesty",
        description:
          "Straightforward pricing, transparent scope boundaries, and zero inflated claims or fake metrics.",
      },
      {
        title: "Communication",
        description:
          "Direct, responsive updates directly with the person designing and developing your project.",
      },
      {
        title: "Continuous Improvement",
        description:
          "Every build applies lessons from modern web standards, accessibility, and real-world product UX.",
      },
    ],
  },

  faqs: [
    {
      question: "How long does a website take?",
      answer:
        "Timelines depend on project scope, page count, custom functionality, and how quickly your content and feedback are ready. We agree on a realistic milestone schedule during planning before work begins.",
    },
    {
      question: "Can you redesign my existing website?",
      answer:
        "Yes. We audit what is currently working, resolve cluttered layouts or mobile usability issues, sharpen your messaging hierarchy, and rebuild the site cleanly using modern responsive code.",
    },
    {
      question: "Will my website work on mobile?",
      answer:
        "Every site is built mobile-first and checked across narrow phones (320px–430px), tablets (768px), and desktops (1024px–1440px+), with readable fluid typography and touch-friendly controls.",
    },
    {
      question: "Can I update the content later?",
      answer:
        "Yes. Content, projects, and services are organized in clean structured data modules so updates are straightforward, and we can discuss CMS or backend-driven editing if your project requires frequent updates.",
    },
    {
      question: "Are domain and hosting included?",
      answer:
        "No—domain registration, hosting plans, and paid third-party subscriptions are billed separately so you own your accounts directly. We guide you through setup and deployment cleanly.",
    },
    {
      question: "How do we get started?",
      answer:
        "Share your business and project goals via the Contact page, email vaibhavsingh9862@gmail.com, or message on WhatsApp (+91 78170 42181). We will review your needs and outline clear next steps.",
    },
  ],

  enquiryOptions: [
    "Website Design",
    "Website Development",
    "Landing Page Development",
    "Website Redesign",
    "Starter website (from ₹4,999)",
    "Business website (from ₹9,999)",
    "Custom build",
  ],
};
