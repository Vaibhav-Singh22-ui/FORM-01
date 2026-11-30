import { siteConfig } from "@/data/site";

export function CapabilityStrip() {
  return (
    <section
      aria-label="Core studio capabilities"
      className="border-y border-[#E5E2DC] bg-white"
    >
      <div className="mx-auto max-w-[1240px] px-4 py-5 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center sm:justify-between sm:gap-x-6">
          {siteConfig.capabilities.map((capability, idx) => (
            <li
              key={capability}
              className="flex items-center gap-4 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.16em] text-[#171717] sm:text-sm"
            >
              <span>{capability}</span>
              {idx < siteConfig.capabilities.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden text-[#FB4616] sm:inline"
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
