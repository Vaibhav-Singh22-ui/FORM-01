"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

export function BrandMark() {
  const parts = siteConfig.brandName.split("/");
  return (
    <span className="inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold tracking-[-0.04em] text-[#171717] sm:text-xl">
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#171717] text-xs font-bold tracking-tight text-[#F7F6F2]"
      >
        F<span className="text-[#FB4616]">/</span>
      </span>
      <span>
        {parts.length === 2 ? (
          <>
            {parts[0]}
            <span className="text-[#FB4616]">/</span>
            {parts[1]}
          </>
        ) : (
          siteConfig.brandName
        )}
      </span>
    </span>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-[#E5E2DC] bg-[#F7F6F2]/95 backdrop-blur-sm"
          : "border-b border-transparent bg-[#F7F6F2]"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label={`${siteConfig.brandName} home`}
          className="inline-flex min-h-[44px] items-center rounded-md pr-2"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {siteConfig.navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-[#171717]/80 transition-colors hover:text-[#FB4616]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#FB4616]"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E2DC] bg-white text-[#171717] transition-colors hover:border-[#171717]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E5E2DC] bg-[#F7F6F2] px-4 pt-3 pb-6 sm:px-6 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#E5E2DC]">
            {siteConfig.navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between py-2 text-base font-medium text-[#171717] transition-colors hover:text-[#FB4616]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#66645F]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-2">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FB4616] px-5 py-3 text-base font-medium text-white transition-colors hover:bg-[#E03A0E]"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
