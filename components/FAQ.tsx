"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E5E2DC] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="faq-heading"
              eyebrow="FAQ"
              title="Questions before we start."
              description="Straight answers about timelines, mobile readiness, ownership, and how projects kick off."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E5E2DC] rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9]">
              {siteConfig.faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const buttonId = `faq-button-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div key={faq.question} className="px-5 sm:px-7">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(index)}
                        className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#171717] transition-colors hover:text-[#FB4616] sm:text-lg cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E2DC] bg-white transition-transform duration-200 ${
                            isOpen ? "rotate-180 border-[#171717]" : ""
                          }`}
                        >
                          <ChevronDown className="h-4 w-4 text-[#171717]" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-6 pr-10 text-[15px] leading-relaxed text-[#66645F]"
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
