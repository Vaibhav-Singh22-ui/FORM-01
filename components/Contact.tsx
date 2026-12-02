import { Mail, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "./SectionHeading";

export function Contact({ initialNeed }: { initialNeed?: string }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E5E2DC] bg-[#171717] py-16 text-white sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Direct Founder Contact */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeading
                headingId="contact-heading"
                eyebrow="START A PROJECT"
                title="Have a project in mind? Let's make it real."
                description="Share a quick overview of what you are building. You will hear directly from Vaibhav Singh with clear next steps."
                dark
              />

              <div className="mt-8 space-y-5 border-t border-white/15 pt-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    Founder
                  </p>
                  <p className="mt-1 text-lg font-medium text-white">
                    {siteConfig.contact.founderName}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 inline-flex min-h-[44px] items-center gap-2.5 text-base font-medium text-white transition-colors hover:text-[#FB4616] break-all sm:text-lg"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FB4616]" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    Phone (Click to Call)
                  </p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="mt-1 inline-flex min-h-[44px] items-center gap-2.5 text-base font-medium text-white transition-colors hover:text-[#FB4616] sm:text-lg"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#FB4616]" aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex min-h-[44px] items-center gap-2.5 text-base font-medium text-white transition-colors hover:text-[#FB4616] sm:text-lg"
                  >
                    <MessageSquare
                      className="h-4 w-4 shrink-0 text-[#FB4616]"
                      aria-hidden="true"
                    />
                    <span>Chat on WhatsApp (+91 78170 42181)</span>
                  </a>
                </div>

                <p className="pt-2 text-xs leading-relaxed text-[#B8B4AC]">
                  {siteConfig.contact.locationLabel} ·{" "}
                  {siteConfig.contact.responseExpectation}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm initialNeed={initialNeed} />
          </div>
        </div>
      </div>
    </section>
  );
}
