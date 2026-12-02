import { Mail, MessageSquare, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Vaibhav Singh at FORM/01 via email, phone, WhatsApp, or the project enquiry form to discuss your website or web application.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ need?: string }>;
}) {
  const params = await searchParams;
  const initialNeed = typeof params.need === "string" ? params.need : undefined;

  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="CONTACT"
          title="Have a project in mind? Let's make it real."
          description="Reach out directly to Vaibhav Singh by email, phone, WhatsApp, or use the project enquiry form below."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <section
          aria-label="Contact channels and enquiry form"
          className="bg-[#171717] py-14 text-white sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Direct Contact Cards */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-[#20201E] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    Founder
                  </p>
                  <p className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                    {siteConfig.contact.founderName}
                  </p>
                  <p className="mt-1 text-sm text-[#C7C3BA]">
                    {siteConfig.contact.locationLabel}
                  </p>
                  <p className="mt-2 text-xs text-[#FFE7DE]">
                    {siteConfig.contact.responseExpectation}
                  </p>
                </div>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-white/15 bg-[#20201E] p-5 transition-colors hover:border-[#FB4616]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FB4616]/15 text-[#FB4616]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#B8B4AC] uppercase">
                      Email Vaibhav
                    </p>
                    <p className="mt-0.5 truncate text-base font-semibold text-white">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-white/15 bg-[#20201E] p-5 transition-colors hover:border-[#FB4616]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#B8B4AC] uppercase">
                      Call Directly
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-white/15 bg-[#183D32]/40 p-5 transition-colors hover:border-[#FB4616]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#183D32] text-white">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#FFE7DE] uppercase">
                      WhatsApp (+91)
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      Message {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              {/* Project Enquiry Form */}
              <div className="lg:col-span-7">
                <ContactForm initialNeed={initialNeed} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
