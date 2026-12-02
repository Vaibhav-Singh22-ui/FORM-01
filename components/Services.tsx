import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { studioServices } from "@/data/services";
import { SectionHeading } from "./SectionHeading";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[#E5E2DC] bg-white py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="services-heading"
          eyebrow="SERVICES"
          title="Everything your website needs. Nothing it doesn't."
          description="Practical, focused design and development services built around clarity, mobile usability, and honest scope."
          align="split"
        />

        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2">
          {studioServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div className="mt-10 flex justify-start sm:justify-end">
          <Link
            href="/services"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#171717]/25 bg-[#F7F6F2] px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-white sm:w-auto"
          >
            <span>Explore Services in Detail</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
