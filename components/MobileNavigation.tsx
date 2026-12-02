"use client";

import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-navigation-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E2DC] bg-white text-[#171717] transition-colors hover:border-[#171717] cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-[68px] z-50 max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-b border-[#E5E2DC] bg-[#F7F6F2] px-4 pt-3 pb-6 shadow-xl sm:px-6"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col divide-y divide-[#E5E2DC]">
              {siteConfig.navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[48px] items-center justify-between py-2.5 text-base font-medium transition-colors ${
                        active
                          ? "text-[#FB4616]"
                          : "text-[#171717] hover:text-[#FB4616]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#66645F]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 space-y-3">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FB4616] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#E03A0E]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E5E2DC] bg-white px-3 py-2 text-xs font-medium text-[#171717]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#FB4616]" aria-hidden="true" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E5E2DC] bg-white px-3 py-2 text-xs font-medium text-[#171717]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#183D32]" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
