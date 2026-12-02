import { siteConfig } from "@/data/site";

export function CapabilityStrip() {
  return (
    <section
      aria-label="Core studio capabilities"
      className="border-y border-[#E5E2DC] bg-white"
    >
      <div className="mx-auto max-w-[1240px] px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center lg:justify-between">
          {siteConfig.capabilities.map((capability, idx) => (
            <li
              key={capability}
              className="flex items-center gap-4 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.14em] text-[#171717] uppercase sm:text-xs"
            >
              <span>{capability}</span>
              {idx < siteConfig.capabilities.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden text-[#FB4616] lg:inline"
                >
                  /
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
