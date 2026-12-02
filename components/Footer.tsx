import { ArrowUp, Mail, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { BrandMark } from "./Navbar";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E2DC] bg-[#F7F6F2] pt-14 pb-10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link href="/" className="inline-flex min-h-[44px] items-center">
              <BrandMark />
            </Link>
            <p className="mt-3 text-sm font-medium text-[#171717]">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-[#66645F]">
              {siteConfig.shortPositioning}
            </p>
            <p className="mt-3 text-xs font-medium text-[#66645F]">
              {siteConfig.studioTypeNote}
            </p>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#171717] uppercase">
              Studio
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.footerColumns.studio.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-[#66645F] transition-colors hover:text-[#FB4616]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Details Links */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#171717] uppercase">
              Working Together
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.footerColumns.details.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-[#66645F] transition-colors hover:text-[#FB4616]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Founder Contact */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#171717] uppercase">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-[36px] items-center gap-2 font-medium text-[#171717] transition-colors hover:text-[#FB4616] break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#FB4616]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex min-h-[36px] items-center gap-2 font-medium text-[#171717] transition-colors hover:text-[#FB4616]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#183D32]" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 font-medium text-[#171717] transition-colors hover:text-[#FB4616]"
                >
                  <MessageSquare
                    className="h-4 w-4 shrink-0 text-[#183D32]"
                    aria-hidden="true"
                  />
                  <span>Message on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E5E2DC] pt-6 text-xs text-[#66645F] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.brandName} · {siteConfig.positioning}
          </p>

          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:text-[#FB4616]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
