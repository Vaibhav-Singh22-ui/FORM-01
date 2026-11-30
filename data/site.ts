/**
 * Centralized Studio Configuration
 * ---------------------------------------------------------------------------
 * Replace all placeholder values marked with [REPLACE BEFORE LAUNCH]
 * before deploying to production.
 */

export interface SocialPlaceholder {
  label: string;
  /** Leave empty string "" until you add your real profile URL */
  href: string;
  placeholderNote: string;
}

export const siteConfig = {
  // Brand identity [REPLACE BEFORE LAUNCH if using a final agency name]
  brandName: "FORM/01",
  brandTagline: "Independent Digital Studio · India",
  studioTypeNote: "Independent studio · Founder-led",
  shortPositioning:
    "An independent web studio designing and building sharp, high-performing websites for growing businesses.",

  // SEO & Open Graph
  seo: {
    title: "FORM/01 — Websites Built to Move Your Business Forward",
    description:
      "A modern independent web studio designing and developing responsive websites for startups and growing businesses.",
    siteUrl: "https://example.com", // [REPLACE BEFORE LAUNCH]
  },

  // Contact details [REPLACE BEFORE LAUNCH]
  contact: {
    isPlaceholder: true,
    email: "hello@yourdomain.com", // [REPLACE BEFORE LAUNCH]
    phoneDisplay: "+91 00000 00000", // [REPLACE BEFORE LAUNCH]
    whatsappNumber: "910000000000", // [REPLACE BEFORE LAUNCH] Digits only with country code, no "+"
    location: "India · Remote Worldwide",
    responseExpectation: "Typically responds within 1 business day",
    /**
     * Optional real form endpoint (e.g. Formspree, Basin, or custom API route).
     * While empty (""), the enquiry form validates inputs honestly and prepares
     * a prefilled Email / WhatsApp enquiry instead of pretending to submit.
     */
    formEndpoint: "",
  },

  // Social links — leave href empty until real accounts are ready
  socials: [
    {
      label: "Instagram",
      href: "", // [REPLACE BEFORE LAUNCH] e.g. "https://instagram.com/yourhandle"
      placeholderNote: "Add Instagram URL in data/site.ts",
    },
    {
      label: "LinkedIn",
      href: "", // [REPLACE BEFORE LAUNCH] e.g. "https://linkedin.com/company/yourhandle"
      placeholderNote: "Add LinkedIn URL in data/site.ts",
    },
    {
      label: "X / Twitter",
      href: "", // [REPLACE BEFORE LAUNCH] e.g. "https://x.com/yourhandle"
      placeholderNote: "Add X URL in data/site.ts",
    },
  ] as SocialPlaceholder[],

  navLinks: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
  ],

  footerLinks: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  capabilities: [
    "STRATEGY",
    "UI & UX DESIGN",
    "WEB DEVELOPMENT",
    "RESPONSIVE BUILDS",
  ],

  hero: {
    eyebrow: "INDEPENDENT DIGITAL STUDIO · INDIA",
    headlineStart: "Your next website should ",
    headlineHighlight: "do more",
    headlineEnd: " than look good.",
    supportingCopy:
      "We design and build sharp, high-performing websites for businesses ready to make a stronger first impression.",
    primaryCta: "Start a project",
    secondaryCta: "See selected work",
    floatingLabels: ["Strategy", "UI/UX Design", "Development"],
  },

  services: [
    {
      index: "01",
      title: "Website Design",
      description:
        "Clear structure, thoughtful layouts, and visual identity translated into a cohesive, trustworthy web presence.",
      tags: ["Information architecture", "Visual direction", "UI systems"],
      visualType: "design" as const,
    },
    {
      index: "02",
      title: "Website Development",
      description:
        "Responsive, fast-loading, and maintainable websites built cleanly with Next.js, React, and modern CSS.",
      tags: ["Next.js & React", "Clean semantic HTML", "Performance focus"],
      visualType: "development" as const,
    },
    {
      index: "03",
      title: "Landing Page Development",
      description:
        "Focused single-page builds crafted for product launches, campaigns, and turning visitors into qualified enquiries.",
      tags: ["Conversion hierarchy", "Clear CTAs", "Launch-ready"],
      visualType: "landing" as const,
    },
    {
      index: "04",
      title: "Website Redesign",
      description:
        "Improve outdated visuals, fix mobile usability gaps, and sharpen your message so customers immediately understand what you offer.",
      tags: ["UX audit", "Mobile-first cleanup", "Visual refresh"],
      visualType: "redesign" as const,
    },
  ],

  processSteps: [
    {
      step: "01",
      title: "Discover",
      description:
        "Understand your business, your audience, and what your website actually needs to achieve.",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "Agree on page structure, scope, deliverables, and content responsibilities before designing.",
    },
    {
      step: "03",
      title: "Design & Build",
      description:
        "Create the layout, build responsively across breakpoints, review together, and refine.",
    },
    {
      step: "04",
      title: "Launch",
      description:
        "Test thoroughly across devices, publish to your domain, and hand over cleanly.",
    },
  ],
  processNote:
    "Project timelines depend on overall scope and how quickly content and feedback are ready.",

  pricingPlans: [
    {
      id: "Starter website",
      name: "Starter website",
      price: "from ₹4,999",
      summary: "A simple one-page website for an individual or small business.",
      featured: false,
      features: [
        "Custom single-page layout",
        "Responsive mobile & desktop build",
        "Clear service overview & enquiry section",
        "Basic on-page SEO & metadata setup",
        "Clean handover ready to publish",
      ],
      ctaLabel: "Enquire for Starter",
    },
    {
      id: "Business website",
      name: "Business website",
      price: "from ₹9,999",
      summary: "A multi-section or small multi-page business website.",
      featured: true,
      badge: "Recommended",
      features: [
        "Tailored multi-section or multi-page structure",
        "Bespoke visual direction & typography",
        "Dedicated work, service & FAQ sections",
        "Configured enquiry routing (email / WhatsApp)",
        "Cross-device layout & accessibility QA",
      ],
      ctaLabel: "Enquire for Business",
    },
    {
      id: "Custom build",
      name: "Custom build",
      price: "Let's discuss",
      summary: "Custom functionality, integrations, or larger websites.",
      featured: false,
      features: [
        "Scoped around your specific business requirements",
        "Third-party tools, forms, or booking embeds",
        "Expanded page architecture & custom components",
        "Milestone-based delivery & proposal",
        "Post-launch technical guidance",
      ],
      ctaLabel: "Discuss your project",
    },
  ],
  pricingFootnote:
    "Domain, hosting, paid integrations, copywriting, and third-party subscriptions may be billed separately. Final quotes depend on scope, and reasonable revision rounds are agreed upfront in each proposal.",

  about: {
    eyebrow: "ABOUT THE STUDIO",
    badge: "Independent studio · Founder-led",
    heading: "Small studio energy. Serious attention to detail.",
    body: "We're an independent web studio focused on making the web work harder for growing businesses. We bring design thinking and practical development together to create websites that feel clear, credible and easy to use.",
    pillars: [
      {
        title: "Direct collaboration",
        detail:
          "You work directly with the person designing and engineering your website—no layers of handoff.",
      },
      {
        title: "Plain-English clarity",
        detail:
          "We structure pages around what your customers need to trust and choose you, without technical jargon.",
      },
      {
        title: "Crafted to last",
        detail:
          "Clean code, thoughtful typography, and responsive layouts that stay reliable as your business grows.",
      },
    ],
  },

  faqs: [
    {
      question: "How long does a website take?",
      answer:
        "A focused one-page Starter website typically takes around 1 to 2 weeks once your content and details are ready. Larger Business or Custom websites usually take 2 to 4 weeks depending on page count, integrations, and feedback turnaround.",
    },
    {
      question: "Can you redesign my existing website?",
      answer:
        "Yes. We review what is currently working, fix cluttered layouts or poor mobile usability, sharpen the messaging hierarchy, and rebuild the site with a cleaner, modern look.",
    },
    {
      question: "Will my website work on mobile?",
      answer:
        "Every website we build is designed and tested across mobile, tablet, and desktop screen sizes—with readable typography, clean spacing, and comfortable tap targets.",
    },
    {
      question: "Can I update the content later?",
      answer:
        "Yes. We organize text, pricing, and project details cleanly in structured files so updates are straightforward, and we can discuss simple editing setups during planning if you expect frequent updates.",
    },
    {
      question: "Are domain and hosting included?",
      answer:
        "Domain registration, hosting plans, and paid third-party tools are billed separately so you own your accounts directly. We happily guide you through choosing and connecting them.",
    },
    {
      question: "How do we get started?",
      answer:
        "Use the enquiry section below to share a short overview of your business and what you need. We will review your goals, clarify scope together, and share a straightforward plan and quote.",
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
