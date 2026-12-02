"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="divide-y divide-[#E5E2DC] rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9]">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-button-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div key={faq.question} className="px-4 sm:px-7">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#171717] transition-colors hover:text-[#FB4616] sm:py-5 sm:text-lg cursor-pointer"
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
              className="pb-5 pr-4 text-[15px] leading-relaxed text-[#66645F] sm:pb-6 sm:pr-10"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
