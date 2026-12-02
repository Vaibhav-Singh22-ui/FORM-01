import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { WorkPortfolioGrid } from "@/components/WorkPortfolioGrid";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore live websites and interactive web applications developed by FORM/01: TeenHelpline, Cinebid, Nirogi Tanman, and Vaibhav Singh Portfolio.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="PORTFOLIO & CASE STUDIES"
          title="Selected projects built to solve real problems."
          description="Four live web applications and websites across emotional wellness, multiplayer gaming, integrative healthcare, and personal developer branding."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
          aside={
            <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                Live Verification
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                Every project listed here includes a verified live website link,
                real interface screenshots, and an honest breakdown of its UX and
                implementation.
              </p>
            </div>
          }
        />

        <section
          aria-label="Portfolio project showcase"
          className="py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <WorkPortfolioGrid />
          </div>
        </section>

        <CTASection
          title="Want to build something tailored to your business?"
          description="Tell us about your website or web application idea and get clear, practical guidance directly from Vaibhav."
        />
      </main>
      <Footer />
    </>
  );
}
