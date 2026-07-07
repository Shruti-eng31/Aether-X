"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/components/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 80),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          scrub: 0.85,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id="stories" className="relative overflow-hidden py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Interactive timeline"
          title="Four moments, one continuous feeling."
          copy="A sticky horizontal story shows how the device shifts from signal to focus, flow, and presence as the user moves."
        />
      </div>

      <div className="mt-16 overflow-hidden">
        <div ref={trackRef} className="flex w-max gap-5 px-[max(1rem,calc((100vw-1440px)/2+4.5rem))] pb-8">
          {timeline.map((item, index) => (
            <article
              key={item.title}
              className="glass-panel relative flex h-[28rem] w-[82vw] max-w-[34rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 sm:w-[34rem]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_20%,rgba(0,113,227,0.18),transparent_18rem)]" />
              <div className="relative z-10 flex items-center justify-between">
                <p className="text-7xl font-semibold text-white/10">{item.year}</p>
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/12 bg-white/[0.06] text-signal">
                  <item.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="relative z-10">
                <div className="mb-8 h-px bg-gradient-to-r from-signal via-white/24 to-transparent" />
                <h3 className="text-4xl font-semibold text-frost">{item.title}</h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/62">{item.copy}</p>
              </div>
              <span
                className="absolute bottom-0 left-0 h-1 bg-signal"
                style={{ width: `${(index + 1) * 25}%` }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
