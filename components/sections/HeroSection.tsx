"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { specPills, systemBadges } from "@/components/lib/data";

const HeroScene = dynamic(() => import("@/components/sections/HeroScene"), {
  ssr: false,
});

const headline = "The quiet future of personal technology.";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-char]",
        { opacity: 0, y: 34, filter: "blur(16px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.018,
          delay: 4.35,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        "[data-hero-soft]",
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.1, delay: 4.7, ease: "power3.out" }
      );
      gsap.to("[data-hero-orb]", {
        y: -34,
        x: 18,
        duration: 7,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen overflow-hidden pt-28"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,0,128,0.25),transparent_36rem),radial-gradient(circle_at_15%_70%,rgba(0,240,255,0.25),transparent_34rem)]" />
      <div data-hero-orb className="absolute left-[7%] top-[22%] h-80 w-80 rounded-full bg-fuchsia-500/20 blur-[100px]" />
      <div data-hero-orb className="absolute bottom-[10%] right-[8%] h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div data-hero-orb className="absolute top-[40%] left-[45%] h-64 w-64 rounded-full bg-purple-500/15 blur-[90px]" />

      <div className="section-shell grid min-h-[calc(100vh-7rem)] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative z-10 max-w-4xl">
          <p data-hero-soft className="mb-7 text-xs font-semibold uppercase tracking-[0.42em] text-signal">
            AETHER X
          </p>
          <h1
            id="hero-title"
            className="text-balance text-4xl font-medium leading-[1.1] tracking-tight text-frost sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {headline.split(" ").map((word, wordIndex) => (
              <span key={`word-${wordIndex}`} className="inline-block whitespace-nowrap">
                {word.split("").map((letter, letterIndex) => (
                  <span key={`${letter}-${letterIndex}`} data-hero-char className="inline-block">
                    {letter}
                  </span>
                ))}
                {wordIndex !== headline.split(" ").length - 1 && (
                  <span className="inline-block">&nbsp;</span>
                )}
              </span>
            ))}
          </h1>
          <p
            data-hero-soft
            className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-white/66 sm:text-xl"
          >
            A cinematic device concept shaped around silence, light, and invisible intelligence.
            Designed for people who want power to feel effortless.
          </p>

          <div data-hero-soft className="mt-10 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="#design">Explore the system</MagneticButton>
            <MagneticButton href="#video" variant="ghost">
              Watch the reveal
            </MagneticButton>
          </div>

          <div data-hero-soft className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {specPills.map((pill) => (
              <div key={pill.label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl">
                <p className="text-[0.66rem] uppercase tracking-[0.22em] text-white/40">{pill.label}</p>
                <p className="mt-2 text-sm font-semibold text-frost">{pill.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          data-hero-soft
          className="relative h-[34rem] min-h-[28rem] rounded-[2rem] border border-white/10 bg-black/30 shadow-luxury lg:h-[46rem]"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))]" />
          <HeroScene />
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_50%_18%,transparent,rgba(0,0,0,0.45)_72%)]" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap justify-center gap-3 sm:grid sm:grid-cols-3">
            {systemBadges.map((badge) => (
              <div key={badge.label} className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3">
                <badge.icon className="h-4 w-4 text-signal" />
                <span className="text-xs font-semibold text-white/78">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
