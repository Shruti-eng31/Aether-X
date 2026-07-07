"use client";

import { features } from "@/components/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32" aria-labelledby="features-title">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience layer"
          title="Technology that behaves like atmosphere."
          copy="The product system uses private intelligence, expressive haptics, and cinematic surface logic to make daily work feel lighter."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <TiltCard key={feature.title} intensity={7}>
              <article
                data-reveal
                className="spotlight relative min-h-72 overflow-hidden rounded-[1.5rem] border border-white/12 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="absolute inset-px rounded-[1.45rem] bg-gradient-to-br from-white/[0.09] to-white/[0.025]" />
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-signal/12 blur-3xl" />
                <div className="relative z-10">
                  <div className="mb-9 grid h-12 w-12 place-items-center rounded-2xl border border-white/12 bg-white/[0.06] text-signal shadow-glow">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-2xl font-semibold text-frost">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/62">{feature.copy}</p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
