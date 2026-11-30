interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "split";
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
  headingId,
}: SectionHeadingProps) {
  if (align === "split" && description) {
    return (
      <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <div className="mb-3 inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#FB4616]"
            />
            <span
              className={`text-xs font-semibold tracking-[0.14em] uppercase ${
                dark ? "text-[#B8B4AC]" : "text-[#66645F]"
              }`}
            >
              {eyebrow}
            </span>
          </div>
          <h2
            id={headingId}
            className={`font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[44px] ${
              dark ? "text-white" : "text-[#171717]"
            }`}
          >
            {title}
          </h2>
        </div>
        <div className="md:col-span-5">
          <p
            className={`text-base leading-relaxed sm:text-[17px] ${
              dark ? "text-[#C7C3BA]" : "text-[#66645F]"
            }`}
          >
            {description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#FB4616]"
        />
        <span
          className={`text-xs font-semibold tracking-[0.14em] uppercase ${
            dark ? "text-[#B8B4AC]" : "text-[#66645F]"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className={`font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-4xl lg:text-[44px] ${
          dark ? "text-white" : "text-[#171717]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            dark ? "text-[#C7C3BA]" : "text-[#66645F]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
