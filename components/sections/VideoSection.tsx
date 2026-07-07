"use client";

import { Pause, Play, Volume2 } from "lucide-react";
import { useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function VideoSection() {
  const [playing, setPlaying] = useState(true);

  return (
    <section id="video" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <div
          data-reveal
          className="relative min-h-[42rem] overflow-hidden rounded-[2rem] border border-white/12 bg-black shadow-luxury"
        >
          <div
            className={`absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(245,245,247,0.22),transparent_16rem),radial-gradient(circle_at_72%_60%,rgba(0,113,227,0.26),transparent_21rem),linear-gradient(120deg,#000,#151515,#02050a)] bg-[length:180%_180%] ${
              playing ? "animate-gradient" : ""
            }`}
            aria-hidden
          />
          <div className="absolute inset-0 bg-noise opacity-[0.06]" />
          <div className="absolute left-1/2 top-1/2 h-[28rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-[2.6rem] border border-white/18 bg-white/[0.04] shadow-[0_0_100px_rgba(0,113,227,0.28)] backdrop-blur-md">
            <div className="absolute inset-4 rounded-[2rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02)),radial-gradient(circle_at_50%_20%,rgba(0,113,227,0.34),transparent_10rem)]" />
            <div className="absolute left-1/2 top-14 h-24 w-24 -translate-x-1/2 rounded-full border border-white/20 bg-black/50 shadow-glow" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/20" />

          <div className="relative z-10 flex min-h-[42rem] flex-col justify-end p-6 sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.36em] text-signal">Reveal film</p>
            <h2 className="mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[0.98] text-frost sm:text-6xl lg:text-7xl">
              Light becomes interface. Interface becomes instinct.
            </h2>
            <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <p className="max-w-2xl text-base leading-8 text-white/62">
                A luminous reveal sequence frames AURA One in waves of shadow, reflection,
                and spatial color as the device moves from object to atmosphere.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/14 bg-white/[0.07] text-white transition hover:bg-white/14"
                  aria-label={playing ? "Pause reveal animation" : "Play reveal animation"}
                >
                  {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
                <button
                  type="button"
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/14 bg-white/[0.07] text-white transition hover:bg-white/14"
                  aria-label="Ambient audio placeholder"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
                <MagneticButton href="#gallery" variant="ghost" className="min-h-12">
                  View frames
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
