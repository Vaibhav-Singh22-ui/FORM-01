# Antigravity Build Prompt — Premium Web Development Agency Website

You are a senior product designer, award-winning digital art director and senior frontend engineer.

Build a visually exceptional, premium, conversion-focused website for an independent web development studio. Follow the accompanying `design.md` as the source of truth.

## IMPORTANT: Execution constraints

- The first version must be achievable quickly. Prioritize a complete, polished one-page website over complex functionality.
- Inspect the existing repository before editing anything.
- Reuse the current framework, package manager and project structure where possible.
- Do not rewrite working configuration files unnecessarily.
- Do not install a large dependency set.
- Do not add authentication, a database, admin dashboard, CMS or backend unless the repository already requires it.
- Do not stop after creating a plan. Implement the website, run it, inspect it and fix issues.
- Do not ask questions unless a missing detail blocks implementation. Use clearly marked editable placeholders for brand/contact information.

## Brand configuration

Use `FORM/01` as a temporary brand name. Put the brand name, email, phone/WhatsApp, social links, pricing and CTA destinations in one easy-to-edit configuration file.

Clearly mark placeholders in code and do not invent real contact details, client names, testimonials, awards, statistics or business results.

## Visual quality bar

The site must feel like a premium independent digital studio—not a generic AI-generated template.

Design direction:
- Editorial minimalism meets modern tech studio.
- Warm off-white `#F7F6F2` background.
- Charcoal `#171717` text.
- Orange `#FB4616` accent.
- White cards, subtle neutral borders, restrained shadows.
- Space Grotesk headings and DM Sans body text.
- Large, confident typography.
- Excellent spacing and composition.
- A few memorable visual details.
- No purple/blue gradients.
- No generic gradient blobs.
- No excessive glassmorphism.
- No emoji as interface icons.
- No cluttered cards or tiny text.

Make the hero especially strong. Within five seconds, visitors should understand what the studio builds, who it helps and how to contact it.

## Required page sections

Implement in this order:

1. Sticky/responsive navigation.
2. Hero with strong headline, supporting copy, two CTAs and a custom browser/device mockup.
3. Capabilities strip.
4. Selected work with three visually distinct concept projects:
   - Nook — cafe/hospitality website concept.
   - Northstar — coaching/education website concept.
   - Aster — startup/SaaS landing-page concept.
   Clearly label all three as `Concept project`; never present them as real client work.
5. Four service cards: Website Design, Website Development, Landing Pages, Website Refresh.
6. Four-step process: Discover, Plan, Design & Build, Launch.
7. Pricing cards:
   - Starter website from ₹4,999.
   - Business website from ₹9,999.
   - Custom build — Let's discuss.
   Add a visible note that domain, hosting, paid integrations and third-party subscriptions may cost extra.
8. About section with honest founder-led / independent studio positioning.
9. FAQ accordion.
10. Contact section with an enquiry form or honest configured fallback.
11. Footer with navigation and editable contact/social details.

Use the exact copy guidance and interaction requirements in `design.md`, improving wording where needed without changing the positioning.

## Hero content

Eyebrow: `INDEPENDENT DIGITAL STUDIO · INDIA`

Headline: `Your next website should do more than look good.`

Supporting text: `We design and build sharp, high-performing websites for businesses ready to make a stronger first impression.`

Primary CTA: `Start a project`

Secondary CTA: `See selected work`

## Visual implementation details

- Create a custom browser mockup with CSS/HTML if image assets are unavailable.
- The three portfolio concepts must look like three different real design directions, not repeated cards with different colors.
- Use real visual hierarchy, thoughtful grids, typography and whitespace.
- Use restrained hover transitions and subtle reveal animations only where appropriate.
- Keep all motion smooth and support `prefers-reduced-motion`.
- Use Lucide icons if the project already has them; otherwise use simple inline SVG or CSS rather than adding a large icon library.
- Avoid unstable remote image dependencies. Prefer local assets or robust CSS mockups.
- Make the site look excellent at 1440px, 1024px, 768px and 375px widths.

## Functional requirements

- Navigation anchors work.
- Mobile menu opens and closes correctly.
- CTA buttons navigate to the contact section or configured contact action.
- FAQ accordion works with keyboard.
- Form validates required fields.
- Never show a fake success message if the form is not connected.
- If no form endpoint is configured, use an honest email/WhatsApp fallback or clearly mark the form as demo-only until configured.
- All buttons and links must have meaningful actions.
- Include focus-visible styles and accessible labels.
- No horizontal overflow on mobile.
- Use semantic HTML and correct heading hierarchy.

## SEO

Add a suitable page title, meta description, Open Graph metadata, favicon/brand mark if practical, and descriptive image alt text.

## Work sequence

1. Inspect the project and identify the framework and existing run command.
2. Read `design.md`.
3. Implement the page and reusable components.
4. Start the development server using the existing project scripts.
5. Open the site in the browser and inspect desktop and mobile.
6. Fix visual bugs, spacing, overflow, broken links and console errors.
7. Verify the enquiry/contact behavior.
8. Summarize what was implemented, which files changed, how to run it, and every placeholder the owner must replace.

## Final instruction

Do not sacrifice visual quality for extra features. A complete, beautiful, responsive landing page with a real contact path is the goal. Build it now.
