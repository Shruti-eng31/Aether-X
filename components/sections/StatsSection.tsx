"use client";

import { stats } from "@/components/lib/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function StatsSection() {
  return (
    <section id="power" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="stats-title">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,113,227,0.16),transparent_34rem)]" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="Performance"
          title="Fast, cool, and almost impossibly quiet."
          copy="AURA One is imagined around calm performance: every number supports a sensation, not a spec-sheet contest."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const progress = [82, 74, 91, 68][index];
            return (
              <article
                key={stat.label}
                data-reveal
                className="glass-panel relative overflow-hidden rounded-[1.5rem] p-6"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/38 to-transparent" />
                <div className="flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/12 bg-white/[0.06] text-signal">
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div
                    className="relative grid h-20 w-20 place-items-center rounded-full"
                    style={{
                      background: `conic-gradient(#0071E3 ${progress}%, rgba(255,255,255,0.1) 0)`,
                    }}
                    aria-hidden
                  >
                    <span className="grid h-[4.4rem] w-[4.4rem] place-items-center rounded-full bg-black text-xs font-semibold text-white/64">
                      {progress}%
                    </span>
                  </div>
                </div>
                <p className="mt-10 text-5xl font-semibold tracking-normal text-frost">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm leading-6 text-white/58">{stat.label}</p>
                <div className="mt-8 h-20 overflow-hidden rounded-2xl border border-white/8 bg-black/35 p-3">
                  <div className="flex h-full items-end gap-1.5">
                    {Array.from({ length: 16 }).map((_, barIndex) => (
                      <span
                        key={barIndex}
                        className="flex-1 rounded-full bg-gradient-to-t from-signal/80 to-white/70"
                        style={{ height: `${24 + ((barIndex * 17 + index * 9) % 68)}%` }}
                      />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
