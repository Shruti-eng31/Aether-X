"use client";

import { motion } from "framer-motion";
import { productCards } from "@/components/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ProductShowcase() {
  return (
    <section id="design" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="showcase-title">
      <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="Product showcase"
          title="Precision objects for a softer digital life."
          copy="Each surface is staged as a piece of light architecture, balancing performance cues with warm, tactile restraint."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {productCards.map((card, index) => (
            <TiltCard key={card.title} className="h-full" intensity={10}>
              <motion.article
                data-reveal
                data-reveal-y="42"
                transition={{ delay: index * 0.08 }}
                className="spotlight shine relative flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/12 p-6"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.tone}`} />
                <div className="absolute -right-16 top-12 h-52 w-52 rounded-full border border-white/15 bg-white/[0.035] blur-[1px] transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-x-10 top-24 h-72 rounded-[2rem] border border-white/12 bg-black/42 shadow-luxury overflow-hidden transition-transform duration-500 group-hover:scale-[1.035]">
                  {card.image ? (
                    <img 
                      src={card.image} 
                      alt={card.title} 
                      className="h-full w-full object-cover opacity-90 transition-transform duration-700 hover:scale-110" 
                    />
                  ) : (
                    <>
                      <div className="absolute inset-3 rounded-[1.45rem] bg-[radial-gradient(circle_at_55%_18%,rgba(245,245,247,0.35),transparent_18%),linear-gradient(145deg,#050505,#17191d_52%,#030303)]" />
                      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal/70 bg-signal/10 shadow-glow" />
                      <div className="absolute bottom-8 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/30 blur-sm" />
                    </>
                  )}
                </div>

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/42">{card.label}</p>
                    <h3 className="mt-3 text-3xl font-semibold text-frost">{card.title}</h3>
                  </div>
                  <p className="rounded-full border border-white/14 bg-white/[0.06] px-3 py-1 text-sm font-semibold text-white/78">
                    {card.metric}
                  </p>
                </div>

                <div className="relative z-10">
                  <p className="mb-6 max-w-sm text-sm leading-7 text-white/62">{card.copy}</p>
                  <MagneticButton href="#features" variant="ghost" className="min-h-11 px-5">
                    Detail
                  </MagneticButton>
                </div>
              </motion.article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
