"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { MobileNavigation } from "./MobileNavigation";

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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-[#E5E2DC] bg-[#F7F6F2]/95 backdrop-blur-sm"
          : "border-b border-[#E5E2DC]/60 bg-[#F7F6F2]"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.brandName} home`}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-md pr-2"
        >
          <BrandMark />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6 lg:gap-7">
            {siteConfig.navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center text-[15px] font-medium transition-colors ${
                      active
                        ? "text-[#FB4616]"
                        : "text-[#171717]/80 hover:text-[#FB4616]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#FB4616]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}
