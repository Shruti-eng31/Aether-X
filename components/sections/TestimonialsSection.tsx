"use client";

import { testimonials } from "@/components/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  const rows = [...testimonials, ...testimonials];

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Signals"
          title="A quieter kind of desire."
          copy="Early reactions center on the same feeling: the interface has presence without demanding attention."
        />
      </div>

      <div data-reveal className="mt-16 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {rows.map((item, index) => (
            <figure
              key={`${item.name}-${index}`}
              className="glass-panel group h-72 w-[24rem] rounded-[1.5rem] p-6 transition-all duration-300 hover:w-[28rem] hover:border-white/28 sm:w-[30rem] sm:hover:w-[34rem]"
            >
              <blockquote className="text-xl font-medium leading-8 text-frost">
                <span aria-hidden>&quot;</span>
                {item.quote}
                <span aria-hidden>&quot;</span>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-white/14 bg-gradient-to-br from-white/20 to-signal/20 text-sm font-semibold">
                  {item.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-white/45">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
