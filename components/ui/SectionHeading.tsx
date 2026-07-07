"use client";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, copy, align = "center" }: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className={`mx-auto max-w-4xl ${align === "center" ? "text-center" : "text-left"}`}
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-signal">
        {eyebrow}
      </p>
      <h2 className="text-balance text-4xl font-semibold leading-[0.98] tracking-normal text-frost sm:text-5xl lg:text-7xl">
        {title}
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-8 text-white/62 sm:text-lg">
        {copy}
      </p>
    </div>
  );
}
