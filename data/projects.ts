export interface ConceptProject {
  id: "nook" | "northstar" | "aster";
  name: string;
  category: string;
  label: "Concept project";
  goal: string;
  audience: string;
  designFocus: string;
  conversionPath: string;
  palette: string[];
}

export const conceptProjects: ConceptProject[] = [
  {
    id: "nook",
    name: "NOOK",
    category: "Cafe & Hospitality",
    label: "Concept project",
    goal: "Warm editorial website concept designed to showcase seasonal menus, atmosphere, and direct neighborhood footfall.",
    audience: "Specialty cafes, bakeries, boutique dining spots",
    designFocus:
      "Warm paper & roasted espresso palette, unhurried editorial spacing, scannable menu pairing, and prominent opening hours.",
    conversionPath: "Menu preview → Location & table directions CTA",
    palette: ["#FBF7F0", "#261E1A", "#183D32", "#C86D3B"],
  },
  {
    id: "northstar",
    name: "NORTHSTAR",
    category: "Coaching & Education",
    label: "Concept project",
    goal: "Structured education concept built for clear course discovery, parent and student trust, and direct counseling enquiries.",
    audience: "Coaching institutes, cohort academies, independent educators",
    designFocus:
      "Crisp Swiss-grid structure, clear cohort tracks, transparent syllabus framing, and high-contrast enquiry touchpoints.",
    conversionPath: "Course track comparison → Book counseling call CTA",
    palette: ["#FFFFFF", "#13203B", "#FB4616", "#EEF2F7"],
  },
  {
    id: "aster",
    name: "ASTER",
    category: "Startup / SaaS",
    label: "Concept project",
    goal: "Product-led landing page concept built to explain core value in seconds and turn product interest into signups.",
    audience: "Early-stage SaaS founders, software tools, B2B startups",
    designFocus:
      "High-contrast dark-to-light product framing, immediate value proposition, interactive changelog preview, and friction-free trial bar.",
    conversionPath: "Hero product promise → Inline email & trial CTA",
    palette: ["#171717", "#FFFFFF", "#FB4616", "#F7F6F2"],
  },
];
