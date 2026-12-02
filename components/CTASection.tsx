import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function CTASection({
  eyebrow = "START A PROJECT",
  title = "Have a project in mind? Let's build something meaningful.",
  description = "Share what you are building or improving. You will speak directly with Vaibhav—no sales scripts, just clear scope and honest next steps.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
}: CTASectionProps) {
  return (
    <section
      aria-label="Start a project call to action"
      className="border-t border-[#E5E2DC] bg-[#171717] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-white/15 bg-[#20201E] p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#FB4616]"
              />
              <span className="text-xs font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                {eyebrow}
              </span>
            </div>
            <h2 className="heading-section font-[family-name:var(--font-space-grotesk)] font-semibold text-white">
              {title}
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#C7C3BA] sm:text-[17px]">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:flex-col lg:items-stretch">
            <Link
              href={primaryHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FB4616] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#E03A0E]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/10"
              >
                <MessageSquare className="h-4 w-4 text-[#FB4616]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-[#FFE7DE]" aria-hidden="true" />
                <span>Email Directly</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
