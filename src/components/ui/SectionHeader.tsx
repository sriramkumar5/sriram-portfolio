interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }`}
    >
      <div
        className={`mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#d4af37] uppercase ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span>{index}</span>
        <span className="h-px w-8 bg-[#d4af37]/50" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <h2 className="font-serif text-3xl font-medium tracking-tight text-[#f5f3ee] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#9a958a] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
