import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandMark } from "./Navbar";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E2DC] bg-[#F7F6F2] pt-14 pb-10">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center">
              <BrandMark />
            </a>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#66645F]">
              {siteConfig.shortPositioning}
            </p>
            <p className="mt-3 text-xs font-medium text-[#66645F]">
              {siteConfig.studioTypeNote}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#171717] uppercase">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {siteConfig.footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-[#66645F] transition-colors hover:text-[#FB4616]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#171717] uppercase">
              Connect
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <div>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-[#171717] underline decoration-[#E5E2DC] underline-offset-4 transition-colors hover:text-[#FB4616] hover:decoration-[#FB4616]"
                >
                  {siteConfig.contact.email}
                </a>
                {siteConfig.contact.isPlaceholder ? (
                  <span className="ml-2 text-xs text-[#66645F]">
                    (placeholder)
                  </span>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {siteConfig.socials.map((social) =>
                  social.href ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center rounded-full border border-[#E5E2DC] bg-white px-3.5 py-1 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717]"
                    >
                      {social.label}
                    </a>
                  ) : (
                    <span
                      key={social.label}
                      title={social.placeholderNote}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-dashed border-[#E5E2DC] px-3.5 py-1 text-xs text-[#66645F]"
                    >
                      {social.label} (add link)
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E5E2DC] pt-6 text-xs text-[#66645F] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.brandName}. Built cleanly with clarity in
            mind.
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
